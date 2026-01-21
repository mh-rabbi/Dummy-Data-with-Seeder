import { setSeederFactory } from 'typeorm-extension';
import { GenericName } from '../../entities/generic-name.entity';

export default setSeederFactory(GenericName, (faker) => {
    const genericName = new GenericName();
    genericName.name = faker.commerce.productName();
    genericName.description = faker.commerce.productDescription();
    genericName.drugClass = faker.helpers.arrayElement(['Analgesics', 'Antibiotics', 'Antivirals', 'Antifungals', 'Antineoplastics']);
    genericName.indications = faker.lorem.paragraph();
    genericName.dosageForms = faker.helpers.arrayElement(['Tablet', 'Capsule', 'Syrup', 'Injection', 'Ointment']);
    genericName.strengths = faker.helpers.arrayElement(['500mg', '250mg', '100mg', '50mg', '10mg']);
    genericName.routeOfAdministration = faker.helpers.arrayElement(['Oral', 'Intravenous', 'Topical', 'Inhalation']);
    genericName.approvalStatus = faker.helpers.arrayElement(['Approved', 'Pending', 'Rejected']);
    return genericName;
});
