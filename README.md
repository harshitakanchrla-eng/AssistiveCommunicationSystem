# Assistive Communication System

A smartwatch-based assistive communication platform that helps deaf and
non-speaking students communicate their needs to teachers through a
wearable application and a web dashboard.

## Project Overview

The system provides a simple way for students to send predefined
requests such as **Food, Water, Toilet, Help, and Emergency** using a
smartwatch. Requests are stored in Firebase Cloud Firestore and
displayed on the teacher website. The teacher-side interface can also be
used to send a response to the student.

The project aims to reduce communication barriers in educational
environments and support more independent communication.

## Key Features

-   Wear OS smartwatch application for students.
-   Predefined request options for common student needs.
-   Teacher web dashboard to view student requests.
-   Firebase Cloud Firestore integration for cloud data storage and
    synchronization.
-   Two-way communication flow between the student application and
    teacher website.
-   Designed to run on a compatible Wear OS smartwatch, tested with a
    Samsung Galaxy Watch 8.

## System Architecture

``` text
Student
  |
  v
Wear OS Smartwatch App
(Kotlin + Jetpack Compose)
  |
  v
Firebase Cloud Firestore
  |
  v
Teacher Website
(React + Vite)
  |
  v
Teacher response
  |
  v
Firebase Cloud Firestore
  |
  v
Student Smartwatch App
```

The smartwatch application and teacher website communicate through the
shared Firebase project. They do not connect directly to each other.

## Technology Stack

  Component                         Technology
  --------------------------------- ----------------------------
  Student application               Kotlin
  Smartwatch UI                     Jetpack Compose
  Target platform                   Wear OS
  Teacher website                   React
  Frontend development/build tool   Vite
  Cloud database                    Firebase Cloud Firestore
  Device deployment and debugging   Android Debug Bridge (ADB)

## Repository Structure

``` text
AssistiveCommunicationSystem/
├── StudentWatchApp/     # Wear OS smartwatch application
└── TeacherWebsite/      # React + Vite teacher dashboard
```

> The exact files and folders may vary depending on the version of the
> project you upload.

## Prerequisites

Install the following tools before running the project:

-   Android Studio with Wear OS development support
-   JDK version supported by the Android Gradle configuration
-   Node.js and npm
-   Visual Studio Code or another code editor (optional)
-   A Firebase account and a Firebase project
-   A compatible Wear OS smartwatch or emulator

## Firebase Configuration

Both applications must be configured to use the **same Firebase
project**.

### 1. Configure the smartwatch application

1.  Create or open your Firebase project.

2.  Register an Android app in Firebase using the Android package name
    configured in the project.

3.  Download the Firebase `google-services.json` file.

4.  Place it in:

    ``` text
    StudentWatchApp/app/google-services.json
    ```

5.  Open `StudentWatchApp` in Android Studio and sync the Gradle
    project.

### 2. Configure the teacher website

1.  Register a Web App in the same Firebase project.
2.  Copy the Firebase web configuration values.
3.  Add them to the website's Firebase configuration file (for example,
    `config.js` or the configuration file used by your project).
4.  Confirm that the website uses the same Firestore database and
    collection as the smartwatch application.

**Important:** Do not commit real Firebase configuration files, private
keys, service-account files, passwords, or other secrets to a public
repository. Review Firebase's current configuration and security
guidance before publishing.

### 3. Firestore setup

The application uses a Firestore collection named:

``` text
requests
```

Request documents may contain fields such as student ID, student name,
request type, status, teacher reply, timestamps, and teacher ID,
depending on the application version.

Configure Firestore Security Rules before using the system outside
development/testing. Do not use open public read/write rules in a
production deployment. Add Firebase Authentication and role-based access
restrictions so students and teachers can access only the data they are
permitted to use.

## Run the Teacher Website

1.  Open a terminal.

2.  Change directory to the website folder:

    ``` bash
    cd TeacherWebsite
    ```

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Start the development server:

    ``` bash
    npm run dev
    ```

5.  Open the local URL shown in the terminal, usually:

    ``` text
    http://localhost:5173/
    ```

### Open the website on a mobile device on the same Wi-Fi

Run the development server with network access:

``` bash
npm run dev -- --host 0.0.0.0
```

Use the **Network** URL printed by Vite on a phone connected to the same
Wi-Fi network. The laptop must remain on and the development server must
keep running. For access from anywhere without the laptop, deploy the
website to a hosting service such as Firebase Hosting.

## Run the Smartwatch Application

1.  Open the `StudentWatchApp` folder in Android Studio.
2.  Confirm that the Firebase `google-services.json` file is in
    `StudentWatchApp/app/`.
3.  Sync the Gradle project.
4.  Enable Developer Options and ADB debugging on the Wear OS watch.
5.  Enable Wireless debugging on the watch.
6.  Connect the watch and development computer to the same Wi-Fi
    network.
7.  Pair and connect using the IP address and ports displayed on the
    watch.

Example PowerShell commands (replace the address and ports with the
values shown on your watch):

``` powershell
.\adb pair WATCH_IP:PAIRING_PORT
.\adb connect WATCH_IP:DEBUG_PORT
.\adb devices
```

When the watch appears with status `device`, select it from Android
Studio's device selector and click **Run** to build and install the
application.

## How It Works

1.  The student opens the application on the smartwatch.
2.  The student selects a predefined need, such as Food or Water.
3.  The application submits the request to Firebase Cloud Firestore.
4.  The teacher website listens for database updates and displays the
    request.
5.  The teacher can respond through the website.
6.  The response is stored in the shared Firebase backend and can be
    retrieved by the smartwatch application.

Actual delivery behavior depends on internet connectivity and the
current application implementation.

## Testing

Suggested end-to-end test:

1.  Start the teacher website.
2.  Ensure the smartwatch is connected to the internet.
3.  Open the student application on the watch.
4.  Submit a test request such as **Food**.
5.  Verify that a corresponding document appears in the Firestore
    `requests` collection.
6.  Verify that the request appears on the teacher dashboard.
7.  Send a teacher response and verify that the student application
    receives/displays it.

## Current Limitations

-   Cloud request synchronization requires internet connectivity.
-   The current interface uses predefined requests rather than
    unrestricted natural-language conversation.
-   The smartwatch depends on battery power and device availability.
-   Offline request queuing, automatic retry, emergency escalation, and
    production-grade role-based access control should be implemented and
    tested before real-world deployment.
-   This prototype is an assistive communication aid; it does not
    replace teacher supervision or emergency services.

## Future Enhancements

-   Firebase Authentication and role-based access control.
-   Push notifications for incoming requests.
-   Emergency acknowledgement and escalation.
-   Offline request queue with automatic synchronization.
-   Multiple student and teacher account management.
-   Customizable request buttons and multilingual support.
-   Improved accessibility feedback, including visual and haptic
    confirmation.

## Privacy and Security

This project may handle information about students. Before any
real-world use:

-   Use authenticated accounts and restrictive Firestore Security Rules.
-   Limit access to each student's information to authorized users.
-   Avoid storing unnecessary personal information.
-   Define data retention and deletion policies.
-   Obtain appropriate institutional and guardian permissions where
    required.
-   Never publish credentials, private keys, or sensitive student data
    in the repository.

## Contribution

Contributions and suggestions are welcome. For changes:

1.  Fork the repository.
2.  Create a feature branch.
3.  Make and test your changes.
4.  Submit a pull request with a clear description.

## License

No license has been specified yet. Add a `LICENSE` file before allowing
others to reuse, modify, or distribute this project.

## Acknowledgement

Developed as an assistive technology project to support communication
accessibility in educational environments.
