import { db } from "../firebase";
import {
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  getDocs,
  query,
  where,
} from "firebase/firestore";

// ─── USER PROFILE ───────────────────────────────────────────────────────────

export async function saveUserProfile(uid, data) {
  await setDoc(doc(db, "users", uid), data, { merge: true });
}

export async function getUserProfile(uid) {
  const snap = await getDoc(doc(db, "users", uid));
  return snap.exists() ? snap.data() : null;
}

// ─── STUDY SESSIONS ─────────────────────────────────────────────────────────

export async function saveSessions(uid, sessions) {
  await setDoc(doc(db, "sessions", uid), { sessions });
}

export async function getSessions(uid) {
  const snap = await getDoc(doc(db, "sessions", uid));
  return snap.exists() ? snap.data().sessions : [];
}

// ─── EXAMS ──────────────────────────────────────────────────────────────────

export async function saveExams(uid, exams) {
  await setDoc(doc(db, "exams", uid), { exams });
}

export async function getExams(uid) {
  const snap = await getDoc(doc(db, "exams", uid));
  return snap.exists() ? snap.data().exams : [];
}

// ─── GRADES ─────────────────────────────────────────────────────────────────

export async function saveGrades(uid, grades) {
  await setDoc(doc(db, "grades", uid), { grades });
}

export async function getGrades(uid) {
  const snap = await getDoc(doc(db, "grades", uid));
  return snap.exists() ? snap.data().grades : [];
}