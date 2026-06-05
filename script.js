// function f1() {
//    let a = document.getElementById("sel1").value;
 //   let b = parseInt(document.getElementById("inp1").value);
  //  let c = parseInt(document.getElementById("inp2").value);

    //    let resulta = 0;
   // if (c === "yes") {
     //   result3 = 20;
   // }
//}


function f1() {
    let transport = document.getElementById("sel1").value;
    let days = Number(document.getElementById("inp1").value);
    let people = Number(document.getElementById("inp2").value);

    let transportPrice = 0;

    if (transport === "самолёт") transportPrice = 12000;
    else if (transport === "поезд") transportPrice = 6000;
    else if (transport === "автобус") transportPrice = 3000;

    // транспорт
    let totalTransport = transportPrice * people;

    // проживание
    let livingPerPerson = 2000 * days;
    let totalLiving = livingPerPerson * people;

    // скидка 10% на проживание, если больше 7 дней
    if (days > 7) {
        totalLiving *= 0.9;
    }

    let total = totalTransport + totalLiving;

    // скидка 5% если больше 4 человек
    if (people > 4) {
        total *= 0.95;
    }

    document.getElementById("res1").innerText =
        "Общая стоимость поездки: " + total;
}
