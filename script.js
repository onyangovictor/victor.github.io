// small helper for the footer year  and fake contact submission
document.getElementById('year').textContent = 
new Date().getFullYear();

function submitcontact (e){
    e.preventDefault();
    const status = 
    document.getElementById('formstatus');
    status.textContent = 'Thanks - message sent (demo).';
    // NOTE:This is a demo. To actually send
    messages:
    // -connect a form service (Formspree, Netlify Forms) or
    // -implement a server endpoint and POST to it here
    return false;
}