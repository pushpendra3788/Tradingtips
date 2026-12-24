from flask import Flask, request, jsonify, send_from_directory
import os

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# फाइल अपलोड करने के लिए API
@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({"error": "कोई फाइल नहीं मिली"}), 400
    file = request.files['file']
    if file.filename == '':
        return jsonify({"error": "फाइल का नाम खाली है"}), 400
    
    filepath = os.path.join(UPLOAD_FOLDER, file.filename)
    file.save(filepath)
    return jsonify({"message": "फाइल सफलतापूर्वक अपलोड हो गई!", "filename": file.filename})

# फाइल डाउनलोड करने के लिए API
@app.route('/download/<filename>', methods=['GET'])
def download_file(filename):
    return send_from_directory(UPLOAD_FOLDER, filename, as_attachment=True)

if __name__ == '__main__':
    app.run(debug=True, port=5000)