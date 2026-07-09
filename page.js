// الانتظار حتى يتم تحميل محتوى الـ DOM بالكامل
document.addEventListener("DOMContentLoaded", () => {
    
    // تحديد العناصر باستخدام document.getElementById
    const colorBox = document.getElementById("color-box");
    const changeColorBtn = document.getElementById("change-color-btn");

    // دالة لتوليد رمز لون سداسي عشري (Hex) عشوائي
    function getRandomColor() {
        const letters = "0123456789ABCDEF";
        let color = "#";
        // الرمز السداسي العشري يتكون من 6 خانات بعد علامة #
        for (let i = 0; i < 6; i++) {
            color += letters[Math.floor(Math.random() * 16)];
        }
        return color;
    }

    // إضافة مستمع للأحداث (Event Listener) عند النقر على الزر
    changeColorBtn.addEventListener("click", () => {
        // استدعاء الدالة لتوليد لون جديد
        const newColor = getRandomColor();
        
        // تغيير لون خلفية المربع إلى اللون العشوائي الجديد
        colorBox.style.backgroundBox = newColor; // دعم لبعض المتصفحات القديمة
        colorBox.style.backgroundColor = newColor;
    });
});