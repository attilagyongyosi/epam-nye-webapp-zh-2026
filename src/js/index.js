export const employees = [
    { id: 1, name: "Anikó", role: "Developer", salary: 900000 },
    { id: 2, name: "Gergő", role: "Designer", salary: 750000 },
    { id: 3, name: "Zoltán", role: "Developer", salary: 1100000 },
    { id: 4, name: "Eszter", role: "Manager", salary: 1200000 },
    { id: 5, name: "Dávid", role: "Developer", salary: 850000 }
];

export function getHighEarners(staff, limit) {
    return staff
        .filter(employee => employee.salary > limit)
        .map(employee => employee.name);
}

export function applyDevBonus(staff) {
    return staff.map(employee => {
        if (employee.role === 'Developer') {
            return {
                ...employee,
                salary: Math.round(employee.salary * 1.1)
            };
        }
        return employee;
    });
}
