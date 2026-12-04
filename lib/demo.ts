import type {Profile} from './profile';
const examples=[
['Snigdha','12','Environmental Science','Microplastics in freshwater','Compare particle counts in filtered water samples.','Data analysis','Statistics'],
['Harika','11','Biology','Plant growth under different light conditions','Measure seedling height under different light colours.','Observation','Experiment design'],
['Vikas','10','Robotics','Smart irrigation prototype','Use a soil moisture sensor to control a small water pump.','Arduino','Electronics'],
['Hemanth','12','Computer Science','Waste classification with AI','Compare image classification accuracy across recyclable materials.','Python','Machine learning'],
['Ujwal','11','Computer Science','Crop health image analysis','Explore how leaf colour changes can indicate plant stress.','Python','Image analysis'],
['Rishi','9','Physics','Solar panel angle optimisation','Measure voltage at different panel angles under consistent lighting.','Physics','Measurement'],
['Rahul','8','Mathematics','Patterns in nature','Record and compare symmetry in leaves and flowers.','Geometry','Observation'],
['Meghana','7','Chemistry','Natural water filtration','Compare clarity after filtering muddy water through sand and gravel; not a drinking-water test.','Experiment design','Measurement'],
['Kavya','6','Biology','Seed germination','Track germination under different watering schedules.','Observation','Charts'],
['Aditya','12','Astronomy','Lunar surface features','Compare crater sizes using publicly available lunar imagery.','Image analysis','Physics']];
export const demos=examples.map(([name,grade,subject,title,description,...skills],i)=>({slug:'demo-'+name.toLowerCase(),featured:[0,1,3,9].includes(i),demo:true,data:{name,grade,school:'',headline:title,bio:`Interested in ${subject.toLowerCase()} and hands-on inquiry.`,skills,subjects:[subject],research:[{title,description,link:''}],projects:[],links:[]} satisfies Profile}));
