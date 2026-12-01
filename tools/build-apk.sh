#!/usr/bin/env bash
# Baut die Android-App (APK) ohne Gradle, nur mit den Debian/Ubuntu-Paketen:
#   sudo apt-get install android-sdk-platform-23 aapt apksigner dalvik-exchange zipalign openjdk-17-jdk
# Aufruf: tools/build-apk.sh   → dist/Organik.apk
set -euo pipefail
cd "$(dirname "$0")/.."

JAR=/usr/lib/android-sdk/platforms/android-23/android.jar
OUT=build/apk
KS=${KEYSTORE:-android/organik-release.keystore}
KS_PASS=${KEYSTORE_PASS:-organik-lernapp}
VERSION=$(grep -o "APP_VERSION = '[^']*'" www/index.html | cut -d"'" -f2)

mkdir -p "$OUT/gen" "$OUT/obj" "$OUT/dex" "$OUT/assets" dist

echo "▸ Ressourcen (R.java)"
aapt package -f -m -J "$OUT/gen" -M android/AndroidManifest.xml -S android/res -I "$JAR"

echo "▸ Java kompilieren"
javac -nowarn -Xlint:-options --release 8 -classpath "$JAR" -d "$OUT/obj" \
  android/src/de/organik/lernapp/*.java "$OUT/gen/de/organik/lernapp/R.java"

echo "▸ DEX erzeugen"
dalvik-exchange --dex --min-sdk-version=23 --output="$OUT/dex/classes.dex" "$OUT/obj"

echo "▸ Web-App als Assets kopieren"
mkdir -p "$OUT/assets/www"
cp -r www/. "$OUT/assets/www/"
# Service Worker und Quell-SVG werden in der APK nicht gebraucht
: > "$OUT/assets/www/sw.js"

echo "▸ APK packen (Version $VERSION)"
aapt package -f -M android/AndroidManifest.xml -S android/res -A "$OUT/assets" -I "$JAR" \
  --version-name "$VERSION" -F "$OUT/unsigned.apk"
(cd "$OUT/dex" && aapt add -f ../unsigned.apk classes.dex >/dev/null)

echo "▸ Ausrichten & signieren"
zipalign -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"
if [ ! -f "$KS" ]; then
  echo "  (neuer Signaturschlüssel: $KS – gut aufbewahren, sonst sind Updates ohne Neuinstallation nicht möglich)"
  keytool -genkeypair -keystore "$KS" -storepass "$KS_PASS" -keypass "$KS_PASS" -alias organik \
    -keyalg RSA -keysize 2048 -validity 10000 -dname "CN=Organik Lern-App, O=Privat, C=DE" >/dev/null 2>&1
fi
apksigner sign --ks "$KS" --ks-pass "pass:$KS_PASS" --ks-key-alias organik \
  --min-sdk-version 23 --out dist/Organik.apk "$OUT/aligned.apk"
apksigner verify --print-certs dist/Organik.apk | head -2
ls -lh dist/Organik.apk
