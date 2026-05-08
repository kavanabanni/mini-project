// Moodabidri Town Municipal Council - Department Routing
// All complaints are routed to the TMC office, Dakshina Kannada District - 574227

const departments = {
    municipal: {
        name: 'Moodabidri Town Municipal Council',
        address: 'Near Government Hospital, Moodabidri, Dakshina Kannada District - 574227',
        phone: '08258-236236, 08258-236146',
        email: 'co.moodbidri@gmail.com',
        website: 'http://www.moodbidritown.mrc.gov.in',
        portal: 'E-Sweekruthi IPGRS Portal (http://www.moodbidritown.mrc.gov.in)',
        handles: ['garbage', 'water_leakage', 'drainage', 'streetlight', 'pothole']
    },
    engineering: {
        name: 'Engineering Department - Moodabidri TMC',
        address: 'TMC Office, Near Government Hospital, Moodabidri - 574227',
        phone: '08258-236236',
        email: 'co.moodbidri@gmail.com',
        website: 'http://www.moodbidritown.mrc.gov.in',
        portal: 'E-Sweekruthi IPGRS Portal',
        handles: ['pothole', 'drainage']
    },
    sanitation: {
        name: 'Solid Waste & Sanitation Department - Moodabidri TMC',
        address: 'TMC Office, Near Government Hospital, Moodabidri - 574227',
        phone: '08258-236146',
        email: 'co.moodbidri@gmail.com',
        website: 'http://www.moodbidritown.mrc.gov.in',
        portal: 'E-Sweekruthi IPGRS Portal',
        handles: ['garbage']
    },
    water: {
        name: 'Water Supply Department - Moodabidri TMC',
        address: 'TMC Office, Near Government Hospital, Moodabidri - 574227',
        phone: '08258-236236',
        email: 'co.moodbidri@gmail.com',
        website: 'http://www.moodbidritown.mrc.gov.in',
        portal: 'E-Sweekruthi IPGRS Portal',
        handles: ['water_leakage']
    },
    electrical: {
        name: 'Electrical Department - Moodabidri TMC',
        address: 'TMC Office, Near Government Hospital, Moodabidri - 574227',
        phone: '08258-236236',
        email: 'co.moodbidri@gmail.com',
        website: 'http://www.moodbidritown.mrc.gov.in',
        portal: 'E-Sweekruthi IPGRS Portal',
        handles: ['streetlight']
    }
};

const categoryToDepartment = {
    'pothole': 'engineering',
    'drainage': 'engineering',
    'garbage': 'sanitation',
    'water_leakage': 'water',
    'streetlight': 'electrical'
};

function routeComplaintToOffice(category) {
    const deptKey = categoryToDepartment[category] || 'municipal';
    const dept = departments[deptKey];
    return {
        assignedOffice: deptKey,
        officeDetails: {
            name: dept.name,
            address: dept.address,
            phone: dept.phone,
            email: dept.email,
            website: dept.website,
            portal: dept.portal
        }
    };
}

function getAllDepartments() {
    return departments;
}

function getDepartmentByKey(key) {
    return departments[key] || departments.municipal;
}

module.exports = {
    routeComplaintToOffice,
    getAllDepartments,
    getDepartmentByKey,
    categoryToDepartment
};
