// Firebase Configuration Template
// Copy your actual credentials from Firebase Console and replace the placeholder values

// STEP 1: Go to https://console.firebase.google.com/
// STEP 2: Click ⚙️ Settings → Project Settings
// STEP 3: Scroll to "Your apps" → Web app
// STEP 4: Copy the config object and paste it below
// STEP 5: Save this file as firebase-config.js in the public folder

const firebaseConfig = {
  // Your API key from Firebase Console
  apiKey: "YOUR_API_KEY_HERE",
  
  // Your Firebase project auth domain
  authDomain: "your-project-name.firebaseapp.com",
  
  // Your Firebase project ID
  projectId: "your-project-name",
  
  // Your storage bucket
  storageBucket: "your-project-name.appspot.com",
  
  // Your messaging sender ID
  messagingSenderId: "123456789012",
  
  // Your Firebase app ID
  appId: "1:123456789012:web:abcdef1234567890abcd"
};

// Example of what you'll get from Firebase:
/*
const firebaseConfig = {
  apiKey: "AIzaSyDfwxyz123abc456def789ghi012jkl34m",
  authDomain: "center-lessons-abc123.firebaseapp.com",
  projectId: "center-lessons-abc123",
  storageBucket: "center-lessons-abc123.appspot.com",
  messagingSenderId: "987654321098",
  appId: "1:987654321098:web:xyz789abc123def456"
};
*/

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const auth = firebase.auth();

// Anonymous sign-in for demo/development
// In production, implement proper authentication
auth.signInAnonymously().catch((error) => {
  console.error("Authentication error:", error);
});

// Data access helper functions
const db = {
  // Initialize with default data if database is empty
  initializeIfEmpty: async function() {
    const gradesRef = database.ref('gradesData');
    const snapshot = await gradesRef.once('value');
    if (!snapshot.exists()) {
      const defaultGrades = [
        {
          id: 1,
          name: "الصف الاول الثانوي",
          groups: [
            { id: 101, name: "مجموعة 1", students: [
                { id: 10101, name: "أحمد", paid: false, attendance: false, starred: false, price: 0, discount: 0, quantity: 1 },
                { id: 10102, name: "عمر", paid: false, attendance: false, starred: false, price: 0, discount: 0, quantity: 1 }
            ]},
            { id: 102, name: "مجموعة 2", students: [] }
          ]
        },
        {
          id: 2,
          name: "الصف الثاني الثانوي",
          groups: [
            { id: 201, name: "مجموعة 1", students: [
                { id: 20101, name: "سارة", paid: false, attendance: false, starred: false, price: 0, discount: 0, quantity: 1 }
            ]},
            { id: 202, name: "مجموعة 2", students: [] }
          ]
        },
        {
          id: 3,
          name: "الصف الثالث الثانوي",
          groups: [
            { id: 301, name: "مجموعة 1", students: [] },
            { id: 302, name: "مجموعة 2", students: [] }
          ]
        }
      ];
      await gradesRef.set(defaultGrades);
    }
  },

  // Get grades data with real-time listener
  getGrades: function(callback) {
    database.ref('gradesData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  // Update grades data
  updateGrades: function(data) {
    database.ref('gradesData').set(data);
  },

  // Get reservations with real-time listener
  getReservations: function(callback) {
    database.ref('reservationsData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  // Update reservations data
  updateReservations: function(data) {
    database.ref('reservationsData').set(data);
  },

  // Get Friday bookings with real-time listener
  getFridayBookings: function(callback) {
    database.ref('fridayBookingsData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  // Update Friday bookings data
  updateFridayBookings: function(data) {
    database.ref('fridayBookingsData').set(data);
  },

  // Get lesson bookings with real-time listener
  getLessonBookings: function(callback) {
    database.ref('lessonBookingsData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  // Update lesson bookings data
  updateLessonBookings: function(data) {
    database.ref('lessonBookingsData').set(data);
  }
};

// Helper function to remove real-time listeners when needed
function removeListeners() {
  // This will stop all real-time listeners
  database.ref().off();
}

// Helper function to check Firebase connection
function checkFirebaseConnection() {
  const connectedRef = database.ref('.info/connected');
  connectedRef.on('value', (snap) => {
    if (snap.val() === true) {
      console.log('Connected to Firebase');
    } else {
      console.log('Disconnected from Firebase');
    }
  });
}

// Optional: Monitor connection status
// Uncomment to monitor Firebase connection status
// checkFirebaseConnection();
