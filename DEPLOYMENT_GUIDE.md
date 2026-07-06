# Deployment to Vercel - Quick Guide

## Prerequisites
- GitHub account
- Vercel account (free)
- Firebase credentials (you already have)

---

## Step 1: Connect GitHub to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Connect your GitHub account
5. Select your `maria-juanita` repository
6. Click "Import"

---

## Step 2: Set Environment Variables

In Vercel Project Settings → Environment Variables, add these:

### Firebase Admin (for server-side)
```
FIREBASE_PROJECT_ID=maria-juanita
FIREBASE_CLIENT_EMAIL=firebase-adminsdk-fbsvc@maria-juanita.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=(your private key from .env.local)
```

### Firebase Client (public keys - safe to expose)
```
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSyBJ7uEIp2YmGmc3Vk6KNYyrHAwFYZ7xGwc
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=maria-juanita.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=maria-juanita
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=maria-juanita.firebasestorage.app
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=564765351288
NEXT_PUBLIC_FIREBASE_APP_ID=1:564765351288:web:c5f2eb0213990878777c8d
```

### Resend (for welcome emails - optional for now)
```
RESEND_API_KEY=re_xxxxxxxxxxxxx
RESEND_FROM_EMAIL=noreply@resend.dev
```

---

## Step 3: Deploy

1. Click "Deploy"
2. Wait for build to complete (5-10 minutes)
3. Get your live URL
4. Test signup form

---

## Post-Deploy Verification

✅ Check homepage loads  
✅ Test signup form  
✅ Verify welcome email sends  
✅ Check Firestore for member record  

---

## If Deploy Fails

**Most common issues:**

1. **Missing environment variables**
   - Go to Settings → Environment Variables
   - Add all Firebase and Resend keys
   - Redeploy

2. **Firebase connection error**
   - Verify FIREBASE_PRIVATE_KEY is properly formatted
   - Should have escaped newlines (`\n`)
   - Copy exactly from .env.local

3. **Build fails**
   - Check build logs in Vercel console
   - Verify all dependencies installed locally: `npm install`
   - Commit and push fix to GitHub
   - Vercel will auto-redeploy

---

## Important: Rotate Firebase Service Account Key

**After deploying to production:**
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Project Settings → Service Accounts
3. Delete the old key used in .env.local
4. Generate new key
5. Update ONLY in Vercel (don't commit to GitHub)
6. This prevents accidental exposure

---

## Future: Connect to GitHub

To auto-deploy on every push:
1. In Vercel → Settings → Git
2. Make sure GitHub is connected
3. Set production branch to `main`
4. Every push to `main` auto-deploys

For now, you can merge feature branch to main when ready.

---

## Troubleshooting

**Need to check live errors?**
- Vercel → Deployments → Latest → Logs

**Need to rollback?**
- Vercel → Deployments → Select previous → Redeploy

**Need to see environment variables?**
- Vercel → Settings → Environment Variables (read-only)

---

## Support

Contact developer if:
- Deploy fails with cryptic error
- Environment variables not working
- Live site showing errors not in local
- Need to modify any server-side logic

