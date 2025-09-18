let hour = 6;

if (hour >= 1 && hour <= 6) {
    console.log("Early Morning");
} else if (hour >= 7 && hour <= 12) {
    console.log("Morning");
} else if (hour >= 13 && hour <= 18) {
    console.log("Noon");
} else if (hour >= 19 && hour <= 24) {
    console.log("Night");
} else {
    console.log("It is not a valid hour");
}
