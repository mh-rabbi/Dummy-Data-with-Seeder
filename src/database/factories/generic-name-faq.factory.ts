import { setSeederFactory } from 'typeorm-extension';
import { GenericNameFAQ } from '../../entities/generic-name-faq.entity';

export default setSeederFactory(GenericNameFAQ, (faker) => {
    const faq = new GenericNameFAQ();
    faq.question = faker.lorem.sentence() + '?';
    faq.answer = faker.lorem.paragraph();
    faq.contributorDetails = faker.person.fullName() + ', ' + faker.person.jobTitle();
    return faq;
});
