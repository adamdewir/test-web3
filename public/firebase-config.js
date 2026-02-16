// Firebase Configuration
// Replace with your own Firebase project credentials
const firebaseConfig = {
  apiKey: "AIzaSyB0q3CKKmDgwNatcFDgwUur1EB9d5x6kog",
  authDomain: "mr-hany-drbala.firebaseapp.com",
  databaseURL: "https://mr-hany-drbala-default-rtdb.firebaseio.com",
  projectId: "mr-hany-drbala",
  storageBucket: "mr-hany-drbala.firebasestorage.app",
  messagingSenderId: "244098857445",
  appId: "1:244098857445:web:ee1500396823fa0972170c",
  measurementId: "G-GR1G9XBT83"
};

// Initialize Firebase
firebase.initializeApp(firebaseConfig);
const database = firebase.database();
const auth = firebase.auth();

// Anonymous sign-in for demo
auth.signInAnonymously().catch((error) => {
  console.error("Auth error:", error);
});

// Data access functions
const db = {
  // Initialize with default data if empty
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

  // Grades
  getGrades: function(callback) {
    database.ref('gradesData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  updateGrades: function(data) {
    database.ref('gradesData').set(data);
  },

  // Reservations
  getReservations: function(callback) {
    database.ref('reservationsData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  updateReservations: function(data) {
    database.ref('reservationsData').set(data);
  },

  // Friday Bookings
  getFridayBookings: function(callback) {
    database.ref('fridayBookingsData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  updateFridayBookings: function(data) {
    database.ref('fridayBookingsData').set(data);
  },

  // Lesson Bookings
  getLessonBookings: function(callback) {
    database.ref('lessonBookingsData').on('value', (snapshot) => {
      callback(snapshot.val() || []);
    });
  },

  updateLessonBookings: function(data) {
    database.ref('lessonBookingsData').set(data);
  }
};
