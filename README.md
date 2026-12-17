# CareerNav

An early career-guidance web prototype for students, built in June 2025. It asks a short set of interest and personality questions, takes astrological input, and presents a suggested career direction with next-step resources.

This is a learning project from the start of my development journey, kept public as part of the record. My current production work is pinned on my [GitHub profile](https://github.com/Aditya1kumbhar).

## What is in here

- `CareerNav/careernav2.html`: landing page, "Find Your Career Path"
- `CareerNav/quiz.html`: 9-question interest and personality quiz
- `CareerNav/Untitled-3..html`: astrological input page
- `CareerNav/result.html`: result page with save-as-image and download-as-PDF actions
- `CareerNav/Login.html`, `CareerNav/register.html`, `CareerNav/loginauth.html`: login and registration pages using Firebase Authentication
- `CareerNav/Firebase.ts`: Firebase web configuration snippet

## Tech

- Static HTML, CSS and JavaScript, no build step
- Bootstrap for layout and components
- Firebase Authentication and Analytics (web SDK 11.9.1, loaded from CDN)

## Run it locally

No install needed. Clone the repo and open the landing page in a browser:

```bash
git clone https://github.com/Aditya1kumbhar/CareerNav.git
cd CareerNav
open CareerNav/careernav2.html
```

Login and registration need network access for the Firebase CDN scripts.

## Status and honest limits

- Prototype, not a maintained product. Last updated June 2025.
- The result page is a fixed example output, not yet computed from quiz answers.
- Some login files are duplicated under `CareerNav/login/`.
- No tests, no deployment.

## Author

Aditya Kumbhar, B.Sc. Computer Applications, SPPU 2028. Portfolio: [adityakumbhar.vercel.app](https://adityakumbhar.vercel.app)
