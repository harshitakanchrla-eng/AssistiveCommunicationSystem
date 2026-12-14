import {
  collection,
  addDoc,
  updateDoc,
  doc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
  getDocs
} from "firebase/firestore";
import { db, DEMO_MODE } from "./firebase";
import { DEMO_STUDENTS } from "../config";

// In-memory demo store
let demoRequests = [
  {
    id: "demo-req-1",
    requestId: "demo-req-1",
    studentId: "student001",
    studentName: "Student One",
    requestType: "WATER",
    message: "I need water",
    status: "Pending",
    teacherReply: "",
    createdAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 5).toISOString(),
    teacherId: ""
  },
  {
    id: "demo-req-2",
    requestId: "demo-req-2",
    studentId: "student002",
    studentName: "Student Two",
    requestType: "EMERGENCY",
    message: "Emergency help needed",
    status: "Pending",
    teacherReply: "",
    createdAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 2).toISOString(),
    teacherId: ""
  },
  {
    id: "demo-req-3",
    requestId: "demo-req-3",
    studentId: "student001",
    studentName: "Student One",
    requestType: "FOOD",
    message: "I am hungry",
    status: "Responded",
    teacherReply: "I am coming with food.",
    createdAt: new Date(Date.now() - 1000 * 60 * 15).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 10).toISOString(),
    teacherId: "teacher001"
  },
  {
    id: "demo-req-4",
    requestId: "demo-req-4",
    studentId: "student003",
    studentName: "Student Three",
    requestType: "TOILET",
    message: "Need to use the toilet",
    status: "Completed",
    teacherReply: "Please go ahead.",
    createdAt: new Date(Date.now() - 1000 * 60 * 40).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
    teacherId: "teacher001"
  },
  {
    id: "demo-req-5",
    requestId: "demo-req-5",
    studentId: "student002",
    studentName: "Student Two",
    requestType: "HELP",
    message: "I need help with my work",
    status: "Pending",
    teacherReply: "",
    createdAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 8).toISOString(),
    teacherId: ""
  }
];

let demoListeners = [];

function notifyDemoListeners() {
  demoListeners.forEach((cb) => cb([...demoRequests]));
}

export function subscribeToRequests(callback) {
  if (DEMO_MODE) {
    // Immediate call with current data
    callback([...demoRequests]);
    demoListeners.push(callback);
    // Return unsubscribe
    return () => {
      demoListeners = demoListeners.filter((l) => l !== callback);
    };
  }

  // Real Firebase listener
  if (!db) {
    console.error("Firestore not initialized");
    callback([]);
    return () => {};
  }

  const q = query(collection(db, "requests"), orderBy("createdAt", "desc"));
  const unsubscribe = onSnapshot(
    q,
    (snapshot) => {
      const requests = snapshot.docs.map((docSnap) => {
        const data = docSnap.data();
        return {
          id: docSnap.id,
          requestId: docSnap.id,
          studentId: data.studentId || "",
          studentName: data.studentName || "",
          requestType: data.requestType || "",
          message: data.message || "",
          status: data.status || "Pending",
          teacherReply: data.teacherReply || "",
          createdAt: data.createdAt?.toDate?.()?.toISOString?.() || data.createdAt || new Date().toISOString(),
          updatedAt: data.updatedAt?.toDate?.()?.toISOString?.() || data.updatedAt || new Date().toISOString(),
          teacherId: data.teacherId || ""
        };
      });
      callback(requests);
    },
    (error) => {
      console.error("Error listening to requests:", error);
      callback([]);
    }
  );
  return unsubscribe;
}

export async function updateRequestStatus(requestId, status, teacherReply = "", teacherId = "teacher001") {
  if (DEMO_MODE) {
    const idx = demoRequests.findIndex((r) => r.id === requestId || r.requestId === requestId);
    if (idx !== -1) {
      demoRequests[idx] = {
        ...demoRequests[idx],
        status,
        teacherReply: teacherReply || demoRequests[idx].teacherReply,
        teacherId,
        updatedAt: new Date().toISOString()
      };
      notifyDemoListeners();
      return { success: true };
    }
    return { success: false, error: "Request not found" };
  }

  if (!db) return { success: false, error: "Firestore not initialized" };

  try {
    const ref = doc(db, "requests", requestId);
    await updateDoc(ref, {
      status,
      teacherReply,
      teacherId,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error("Error updating request:", error);
    return { success: false, error: error.message };
  }
}

export async function sendTeacherResponse(requestId, reply, teacherId = "teacher001") {
  return updateRequestStatus(requestId, "Responded", reply, teacherId);
}

export async function markCompleted(requestId, teacherId = "teacher001") {
  return updateRequestStatus(requestId, "Completed", "", teacherId);
}

export function getDemoStudents() {
  return DEMO_STUDENTS;
}

// Helper to create a new request (mainly for testing / future use)
export async function createRequest(requestData) {
  if (DEMO_MODE) {
    const id = "demo-req-" + Date.now();
    const newReq = {
      id,
      requestId: id,
      ...requestData,
      status: "Pending",
      teacherReply: "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      teacherId: ""
    };
    demoRequests.unshift(newReq);
    notifyDemoListeners();
    return { success: true, id };
  }

  if (!db) return { success: false, error: "Firestore not initialized" };

  try {
    const docRef = await addDoc(collection(db, "requests"), {
      ...requestData,
      status: "Pending",
      teacherReply: "",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
      teacherId: ""
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    return { success: false, error: error.message };
  }
}
