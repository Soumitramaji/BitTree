BitTree 🌳

BitTree is a modern, user-friendly “link in bio” platform built with Next.js, MongoDB, and React. It allows users to create a personalized landing page with a custom handle, profile picture, description, and multiple links — perfect for social media profiles, portfolios, or personal branding.


Features -

- Custom Handles: Claim a unique handle for your profile.
- Multiple Links: Add as many links as you want with custom text.
- Profile Picture & Description: Personalize your BitTree page.
- Instant Validation: Checks if a handle is already taken.
- Fast & Scalable: Built on Next.js with MongoDB for quick data storage and retrieval.


Tech Stack -

- Frontend: Next.js (App Router), React, Tailwind CSS
- Backend: Next.js API Routes, MongoDB
- Deployment Ready: Can be deployed on Vercel or any Node.js hosting


Example Workflow -

- User enter a desired handle on the homepage.
- System checks if the handle is available.
- If available, user are redirected to a form to add links, a picture, and a description.
- User can view their live BitTree profile at yourhandle URL.


📸 Screenshots -

**Home Page**  
![Home](Screenshots/home.png)

**Generate Page 1**  
![Generate](Screenshots/generate1.png)

**Generate Page 2**  
![Generate](Screenshots/generate2.png)

**Generate Page 3**  
![Generate](Screenshots/generate3.png)

**User Handle Page**  
![Handle](Screenshots/handle.png)


🚀 Getting Started -

Follow these steps to run Bitlinks locally:

1. Clone the repository

git clone (https://github.com/Soumitramaji/BitTree-Store-Link.git)

run

cd bitlinks

2. Install dependencies

npm install
or
yarn install

3. Set up environment variables

MONGODB_URI=mongodb://localhost:27017/

NEXT_PUBLIC_HOST=http://localhost:3000

4. Run the development server

npm run dev
or
yarn dev

5. Open the link in browser

http://localhost:3000
