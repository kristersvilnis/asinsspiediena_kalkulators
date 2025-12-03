function aprekinatAsinsspiedienu() {
    const sist = parseInt(document.getElementById("sist").value);
    const diast = parseInt(document.getElementById("diast").value);
    const pulss = parseInt(document.getElementById("pulss").value);
    const vecums = parseInt(document.getElementById("vecums").value);

    if (!sist || !diast) {
        alert("Lūdzu ievadiet asinsspiedienu!");
        return;
    }

    const pulsaSpiediens = sist - diast;
    const map = Math.round(diast + (pulsaSpiediens / 3));
    let kategorija = "";
    let klase = "";

    if (sist >= 180 || diast >= 120) {
        kategorija = "Hipertensīvā krīze";
        klase = "krize";
    }
    else if (sist >= 140 || diast >= 90) {
        kategorija = "Hipertensija";
        klase = "hip2";
    }
    else if (sist >= 120 || diast >= 80) {
        kategorija = "Paaugstināts";
        klase = "paaugstinats";
    }
    else if (sist < 90 || diast < 60) {
        kategorija = "Hipotensija";
        klase = "zems";
    }
    else {
        kategorija = "Normāls";
        klase = "normals";
    }

    const rezultati = document.getElementById("rezultati");
    rezultati.classList.add("radit");
    const statusaZime = document.getElementById("statusaZime");
    statusaZime.textContent = kategorija;
    statusaZime.className = "statusa-zime " + klase;
    document.getElementById("klasifikacija").textContent = kategorija;
    document.getElementById("map").textContent = map + " mmHg";
    document.getElementById("pulsaSpiediens").textContent = pulsaSpiediens + " mmHg";
    document.getElementById("sisInfo").textContent = sist;
    document.getElementById("diaInfo").textContent = diast;

    if (pulss) {
        document.getElementById("pulsaInfo").style.display = "block";
        document.getElementById("pulsaVertiba").textContent = pulss;
    }
    else {
        document.getElementById("pulsaInfo").style.display = "none";
    }

    if (vecums) {
        document.getElementById("vecumaInfo").style.display = "block";
        document.getElementById("vecumaVertiba").textContent = vecums;
    }
    else {
        document.getElementById("vecumaInfo").style.display = "none";
    }

    let bridinajumiHTML = "";
    document.getElementById("bridinajumi").innerHTML = bridinajumiHTML;
}

function notirit() {
    document.getElementById("sist").value = "";
    document.getElementById("diast").value = "";
    document.getElementById("pulss").value = "";
    document.getElementById("vecums").value = "";
    const rezultati = document.getElementById("rezultati");
    rezultati.classList.remove("radit");
}