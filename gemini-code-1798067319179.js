// टैब बदलने के लिए
function showSection(sectionId) {
    document.querySelectorAll('main section').forEach(sec => sec.classList.add('hidden'));
    document.getElementById(sectionId).classList.remove('hidden');
}

// 1. पोस्ट, इमेज, वीडियो और ऑडियो अपलोड करने का फंक्शन
function createPost() {
    const text = document.getElementById('articleText').value;
    const fileInput = document.getElementById('mediaUpload');
    const container = document.getElementById('postsContainer');

    const postDiv = document.createElement('div');
    postDiv.className = 'post-card';
    postDiv.innerHTML = `<p>${text}</p>`;

    if (fileInput.files.length > 0) {
        const file = fileInput.files[0];
        const fileURL = URL.createObjectURL(file);

        if (file.type.startsWith('image/')) {
            postDiv.innerHTML += `<img src="${fileURL}" width="100%">`;
        } else if (file.type.startsWith('video/')) {
            postDiv.innerHTML += `<video src="${fileURL}" controls width="100%"></video>`;
            document.getElementById('shortPlayer').src = fileURL; // शॉर्ट्स में भी सेट करें
        } else if (file.type.startsWith('audio/')) {
            postDiv.innerHTML += `<audio src="${fileURL}" controls></audio>`;
        }
        // डाउनलोड बटन जोड़ें
        postDiv.innerHTML += `<br><a href="${fileURL}" download="${file.name}">फाइल डाउनलोड करें</a>`;
    }

    container.prepend(postDiv);
    document.getElementById('articleText').value = '';
    fileInput.value = '';
}

// 2. चैटिंग फंक्शन (बेसिक फ्रंटएंड)
function sendMessage() {
    const input = document.getElementById('chatInput');
    const chatBox = document.getElementById('chatBox');
    if (input.value.trim() !== "") {
        chatBox.innerHTML += `<p><b>आप:</b> ${input.value}</p>`;
        input.value = "";
        chatBox.scrollTop = chatBox.scrollHeight;
    }
}

// 3. एक्सेल (CSV) डेटा डाउनलोड और लाइन जोड़ना
function addRow() {
    const table = document.getElementById('dataTable');
    const row = table.insertRow(-1);
    for (let i = 0; i < 3; i++) {
        const cell = row.insertCell(i);
        cell.contentEditable = "true";
        cell.innerText = "यहाँ लिखें";
    }
}

function downloadCSV() {
    const table = document.getElementById('dataTable');
    let csv = [];
    for (let i = 0; i < table.rows.length; i++) {
        let row = [], cols = table.rows[i].cells;
        for (let j = 0; j < cols.length; j++) {
            row.push(cols[j].innerText);
        }
        csv.push(row.join(","));
    }
    const csvFile = new Blob([csv.join("\n")], { type: "text/csv" });
    const downloadLink = document.createElement("a");
    downloadLink.download = "data.csv";
    downloadLink.href = window.URL.createObjectURL(csvFile);
    downloadLink.click();
}

// 4. लाइव कैमरा और फोटो कैप्चर
function startCamera() {
    const video = document.getElementById('cameraStream');
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => { video.srcObject = stream; })
        .catch(err => alert("कैमरा चालू नहीं हो सका: " + err));
}

function takePhoto() {
    const video = document.getElementById('cameraStream');
    const canvas = document.getElementById('photoCanvas');
    const context = canvas.getContext('2d');
    context.drawImage(video, 0, 0, 320, 240);
    
    const dataURL = canvas.toDataURL('image/png');
    const downloadBtn = document.getElementById('downloadPhoto');
    downloadBtn.href = dataURL;
    downloadBtn.classList.remove('hidden');
    canvas.classList.remove('hidden');
}