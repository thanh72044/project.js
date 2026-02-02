"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function addTwo(num) {
    return num + 2;
    //return "2";
}
function ToUpper(val) {
    return val.toUpperCase();
}
ToUpper("5");
function ToUppers(name, email, login) {
}
ToUppers(1, "2", true);
var loginUser = function (name, email, ispaid) {
    if (ispaid === void 0) { ispaid = false; }
};
loginUser("1", 2);
function getValue(myVal) {
    if (myVal > 5) {
        return true;
    }
    return "200";
}
var getHeloo = function (h) {
    return " ";
};
//const hero = [ "A", "B", "C"]
var hero = [1, 2, 3];
hero.map(function (hero) {
    return "he is a ".concat(hero);
});
