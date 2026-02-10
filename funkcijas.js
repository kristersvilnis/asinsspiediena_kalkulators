function aprekinatAsinsspiedienu() {
    const sist = Number(document.getElementById("sist").value);
    const diast = Number(document.getElementById("diast").value);
    const pulss = Number(document.getElementById("pulss").value);
    const vecums = Number(document.getElementById("vecums").value);

    if (!Number.isFinite(sist) || !Number.isFinite(diast)) {
        alert("Lūdzu ievadiet gan sistolisko, gan diastolisko spiedienu.");
        return;
    }

    if (sist <= 0 || diast <= 0) {
        alert("Asinsspiediena vērtībām jābūt lielākām par 0.");
        return;
    }

    if (diast >= sist) {
        alert("Diastoliskais spiediens parasti ir zemāks par sistolisko. Lūdzu pārbaudiet ievadi.");
        return;
    }

    const pulsaSpiediens = sist - diast;
    const map = Math.round((sist + (2 * diast)) / 3);

    // Klasifikācija (balstīta uz plaši lietotajām ACC/AHA robežām pieaugušajiem)
    let kategorija = "";
    let klase = "";

    if (sist >= 180 || diast >= 120) {
        kategorija = "Hipertensīvā krīze";
        klase = "krize";
    } else if (sist >= 140 || diast >= 90) {
        kategorija = "Hipertensija (2. stadija)";
        klase = "hip2";
    } else if ((sist >= 130 && sist <= 139) || (diast >= 80 && diast <= 89)) {
        kategorija = "Hipertensija (1. stadija)";
        klase = "hip1";
    } else if (sist >= 120 && sist <= 129 && diast < 80) {
        kategorija = "Paaugstināts";
        klase = "paaugstinats";
    } else if (sist < 90 || diast < 60) {
        kategorija = "Hipotensija";
        klase = "zems";
    } else {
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

    if (Number.isFinite(pulss) && pulss > 0) {
        document.getElementById("pulsaInfo").style.display = "block";
        document.getElementById("pulsaVertiba").textContent = pulss;
    } else {
        document.getElementById("pulsaInfo").style.display = "none";
    }

    if (Number.isFinite(vecums) && vecums > 0) {
        document.getElementById("vecumaInfo").style.display = "block";
        document.getElementById("vecumaVertiba").textContent = vecums;
    } else {
        document.getElementById("vecumaInfo").style.display = "none";
    }

    let bridinajumi = [];

    if (pulsaSpiediens > 60) {
        bridinajumi.push("Pulsa spiediens ir augsts (> 60 mmHg). Ieteicams konsultēties ar ārstu.");
    } else if (pulsaSpiediens < 25) {
        bridinajumi.push("Pulsa spiediens ir zems (< 25 mmHg). Ja ir simptomi, konsultējieties ar ārstu.");
    }

    if (kategorija === "Hipertensīvā krīze") {
        bridinajumi.push("Tas var būt neatliekams stāvoklis, īpaši, ja ir sāpes krūtīs, elpas trūkums vai neiroloģiski simptomi.");
    }

    const bridinajumiBloks = document.getElementById("bridinajumi");
    if (bridinajumi.length > 0) {
        bridinajumiBloks.innerHTML = `<ul>${bridinajumi.map((z) => `<li>${z}</li>`).join("")}</ul>`;
        bridinajumiBloks.className = "bridinajumi redzami";
    } else {
        bridinajumiBloks.innerHTML = "";
        bridinajumiBloks.className = "bridinajumi";
    }
}

function notirit() {
    document.getElementById("sist").value = "";
    document.getElementById("diast").value = "";
    document.getElementById("pulss").value = "";
    document.getElementById("vecums").value = "";

    const rezultati = document.getElementById("rezultati");
    rezultati.classList.remove("radit");

    document.getElementById("bridinajumi").innerHTML = "";
    document.getElementById("bridinajumi").className = "bridinajumi";
}
