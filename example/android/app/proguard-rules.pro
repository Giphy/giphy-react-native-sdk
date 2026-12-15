# Add project specific ProGuard rules here.
# By default, the flags in this file are appended to flags specified
# in /usr/local/Cellar/android-sdk/24.3.3/tools/proguard/proguard-android.txt
# You can edit the include path and order by changing the proguardFiles
# directive in build.gradle.
#
# For more details, see
#   http://developer.android.com/guide/developing/tools/proguard.html

# Add any project specific keep options here:
# react-native-config reads the API keys from BuildConfig through reflection.
-keep class com.example.giphyreactnativesdk.BuildConfig { *; }
# Detox's separate test APK uses Kotlin runtime members that the app itself
# does not reference (including Result.Companion, TuplesKt and SuspendLambda).
-keep class kotlin.** { *; }
-keep class kotlinx.coroutines.** { *; }
-keep class com.facebook.react.views.** { *; }
-keep class androidx.appcompat.widget.** { *; }
-keep class com.reactnativecommunity.picker.** { *; }
