module.exports = function workingHours(req, res, next) {
    const date = new Date();
    const day = date.getDay();       // 0 = Sunday, 6 = Saturday
    const hour = date.getHours();    // 0 - 23

    // Only allow Monday–Friday, 9am–5pm
    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        next();
    } else {
        res.send("<h1>Sorry! The website is available only during working hours (Mon–Fri, 9–17).</h1>");
    }
};
