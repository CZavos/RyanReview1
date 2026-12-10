Networking Checkpoint Quiz
A static quiz (HTML/CSS/JS, no build step). Students enter their name, answer 12 questions, and get a review explaining each answer. Results are emailed to the instructor.
Deploy on GitHub Pages
Create a repo and upload `index.html`, `style.css`, `quiz.js`, `config.js`.
Settings > Pages > Deploy from branch `main` / root.
Share the `https://<user>.github.io/<repo>/` link.
Enable email
Go to https://web3forms.com, enter `chuck.zavos@gwmek.org`, create an Access Key, and confirm the email they send.
Paste the key into `WEB3FORMS_KEY` in `config.js`.
Until a key is set (or if sending fails), students see an "Email my results" button that opens a pre-filled email instead.
