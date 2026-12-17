# Rasm-O-Riwaaj

The project contains a public website (`website/`) and a cross-platform event-planning app (`mobile/`).

## Install the app on a phone

You need a computer with internet access for the one-time build, and a free Expo account. The build runs in Expo's cloud, so you do not need Android Studio or Xcode.

1. Install the current **Node.js LTS** from [nodejs.org](https://nodejs.org/), then restart your computer if the installer asks.
2. Open a terminal in the `mobile` folder:
   - **Windows:** Open the project folder in File Explorer, open the `mobile` folder, click the address bar, type `powershell`, and press Enter.
   - **Mac:** Open Terminal, type `cd ` (with a space), drag the `mobile` folder into Terminal, then press Enter.
3. Install the project packages:

   ```sh
   npm install
   ```

4. Create a free account at [expo.dev](https://expo.dev/), then sign in from the terminal:

   ```sh
   npx eas-cli@latest login
   ```

5. Link this app to your Expo account. When asked, choose to create a new EAS project:

   ```sh
   npm run configure:build
   ```

6. Build the install file for your phone:

   **Android**

   ```sh
   npm run build:android
   ```

   When the build finishes, open the link Expo prints, download the `.apk` on your Android phone, and tap it to install. If Android asks, allow installs from that browser.

   **iPhone**

   An iPhone install build requires an active Apple Developer account and your iPhone registered with the build. After setup, run:

   ```sh
   npm run build:ios
   ```

   Follow Expo's prompts to sign the build and register the device. The finished build link contains the install steps.

### Try it without building

Install **Expo Go** from Google Play or the Apple App Store. On your computer, open a terminal in `mobile`, run:

```sh
npm install
npm start
```

Keep the terminal running, then scan its QR code using Expo Go. Your phone and computer should be on the same Wi-Fi network. This runs the app inside Expo Go; it is not a standalone install.

## Website

Open `website/index.html` in a browser, or serve the folder locally:

```sh
cd website
python3 -m http.server 8080
```

The enquiry form sends submissions through FormSubmit to `roshanalimbbs@gmail.com` and displays an on-page delivery status. FormSubmit may send a one-time activation email to that inbox after the first real submission; click its confirmation link before expecting enquiries to arrive. Visitors can also use the direct email link if the form service is unavailable.

## Important

The sample events are illustrative. App changes are stored on each device and are not shared with other staff. Add an authenticated shared backend before relying on this for live business operations.
