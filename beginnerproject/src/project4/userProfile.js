import { getFirestore, doc, setDoc,collection,getDocs } from "firebase/firestore";
import { firebaseApp } from './firebase-config'; 

const db = getFirestore(firebaseApp);

export const UserProfile = async (userId, userData, profilePicFile) => {
  try {

    await setDoc(doc(db, 'users', userId), {
      ...userData
    });

    console.log("User profile saved successfully.");
  } catch (error) {
    console.error("Error saving user profile:", error);
  }
};

export const fetchUsers = async () => {
  try {
    const usersCollection = collection(db, "users");
    const snapshot = await getDocs(usersCollection);

    const userList = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    return userList;
  } catch (error) {
    return [];
  }
};