import { setSeederFactory } from 'typeorm-extension';
import { GenericNameSafetyAdvice } from '../../entities/generic-name-safety-advice.entity';

export default setSeederFactory(GenericNameSafetyAdvice, (faker) => {
    const advice = new GenericNameSafetyAdvice();
    advice.contraindications = faker.lorem.paragraph();
    advice.warnings = faker.lorem.paragraph();
    advice.sideEffects = faker.lorem.paragraph();
    advice.interactions = faker.lorem.paragraph();
    advice.pregnancyGuidance = faker.lorem.paragraph();
    advice.overdoseInfo = faker.lorem.paragraph();
    return advice;
});
