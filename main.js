function getRandomColor() {
    return Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}


async function generateQrCode() {

    const downloadBtn = document.querySelector("#download-btn")
    const qrData = document.getElementById("input");
    const imgElement = document.querySelector(".img");
    const qrSize = "200x200";
    const url = qrData.value;
    const qrColor = getRandomColor();

    
    qrData.value = "";

    if (!url) {
        alert("Enter a URL or Text")
    }
    const apiUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(url)}&size=${qrSize}&color=${qrColor}`;
    
    try {
        

        const response = await fetch(apiUrl)

        if (!response.ok) {
            alert("Couldn't generate QrCode, Check your URL and Retry")
        }
 
        const data = await response.blob();
        const imgUrl = URL.createObjectURL(data);
        imgElement.src = imgUrl;
        downloadBtn.href = imgUrl;
        document.querySelector(".download-btn").classList.remove("hidden");
    } 
    
    catch (error) {
        console.error(error);
    }
}

document.querySelector(".download-btn").classList.add("hidden");
document.getElementById("generate-btn").addEventListener("click", generateQrCode)