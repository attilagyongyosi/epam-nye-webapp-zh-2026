export const employees = [
    { id: 1, name: "Anikó", role: "Developer", salary: 900000 },
    { id: 2, name: "Gergő", role: "Designer", salary: 750000 },
    { id: 3, name: "Zoltán", role: "Developer", salary: 1100000 },
    { id: 4, name: "Eszter", role: "Manager", salary: 1200000 },
    { id: 5, name: "Dávid", role: "Developer", salary: 850000 },
];

/**
 * Task 1: Find The High Rollers
 * Return an array of names of employees who earn more than the given limit.
 */
export function getHighEarners(staff, limit) {
    return staff
        .filter(
            (person) =>
                typeof person.salary === "number" && person.salary > limit,
        )
        .map((person) => person.name);
}

/**
 * Task 2: Status Update
 * The company is having a 'Developer' bonus day.
 * Increase the salary of all "Developer" roles by 10%.
 * Return the updated array.
 */
export function applyDevBonus(staff) {
    // Return a new array and do not mutate the original objects
    return staff.map((person) => {
        if (person.role === "Developer") {
            return { ...person, salary: Math.round(person.salary * 1.1) };
        }
        return { ...person };
    });
}
