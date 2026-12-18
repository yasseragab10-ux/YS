
const driveInput = document.getElementById("driveLink");
const openButton = document.getElementById("openLibrary");
const message = document.getElementById("message");

openButton.addEventListener("click", function () {

    const link = driveInput.value.trim();

    if (!link) {
        message.textContent = "من فضلك أدخل رابط المكتبة أولاً";
        message.style.color = "#ff5555";
        return;
    }

    try {
        const url = new URL(link);

        if (
            url.protocol !== "https:" ||
            !["drive.google.com", "docs.google.com"].includes(url.hostname)
        ) {
            throw new Error("Invalid Google Drive URL");
        }

        message.textContent = "جاري فتح المكتبة...";
        message.style.color = "#D4AF37";

        window.open(url.href, "_blank", "noopener,noreferrer");

    } catch (error) {
        message.textContent = "الرابط غير صحيح، أدخل رابط Google Drive صالحاً";
        message.style.color = "#ff5555";
    }

});
