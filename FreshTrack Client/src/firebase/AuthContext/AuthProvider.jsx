import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from 'firebase/auth';
import { auth } from '../firebase.init';
import axios from 'axios';

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [loading, setLoading] = useState(true);

    const googleProvider = new GoogleAuthProvider();

    const createUser = (email, password) => {
        setLoading(true)
        return createUserWithEmailAndPassword(auth, email, password)
    }

    // User profile Update
    const profileUpdate = (updateData) => {
        setLoading(true)
        return updateProfile(auth.currentUser, updateData)
    }

    // SIgnIn with email and password
    const signIn = (email, password) => {
        setLoading(true)
        return signInWithEmailAndPassword(auth, email, password)
    }

    // SignIn/Register with Google
    const googlePopUp = () => {
        setLoading(true)
        return signInWithPopup(auth, googleProvider)
    }

    // Sign Out
    const logOut = () => {
        setLoading(true)
        return signOut(auth)
    }

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, currentUser => {
            setUser(currentUser)
            setLoading(false)
            if (currentUser?.email) {
                const userData = { email: currentUser.email }
                axios.post("https://food-expiry-tracker-system-server-six.vercel.app/jwt", userData, {
                    withCredentials: true
                })
                    .then(res => {
                        console.log(res.data);
                        // const token = res.data.token;
                    })
                    .catch(error => {
                        console.log(error);
                    })
            }
        })
        return () => unsubscribe()
    }, [])


    const authInfo = {
        user,
        setUser,
        createUser,
        loading,
        setLoading,
        profileUpdate,
        signIn,
        googlePopUp,
        logOut,

    }

    return <AuthContext value={authInfo}>{children}</AuthContext>
};

export default AuthProvider;