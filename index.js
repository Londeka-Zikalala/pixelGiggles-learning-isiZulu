import express from 'express';
import exphbs from 'express-handlebars';
import bodyParser from 'body-parser';
import pgPromise from 'pg-promise';
import flash from 'express-flash';
import session from 'express-session';
import learningIsizulu from './services/learningIsizulu.js'
import dotenv from 'dotenv';
dotenv.config();

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error('DATABASE_URL is not configured');
}

const db = pgp(connectionString);

app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false
}));

const learningIsizuluRoute = learningIsizulu(db)
const app = express();

app.use(session({ secret: 'your-secret-key', resave: false, saveUninitialized: true }));
app.use(flash());

const handlebars = exphbs.create({
  extname: '.handlebars',
  defaultLayout: false,
  layoutDir: './views/layouts',
});

app.engine('handlebars', handlebars.engine);
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.static('public'));

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

// app.get('/', async (req, res) => {
//   res.render('index', {});
// });



app.get('/', async (req, res) => {
  res.render('home', {});
});

app.get('/next-page', async(req, res) => {
 
  // Handle the logic for the next page
  res.render('Screen', {}); 
});

// app.post('/beginer', async(req, res)=>{
//   let username = req.body.username
//   await learningIsizuluRoute.insertPlayer(username)
//     res.redirect(`beginer`)
// });

app.post('/beginer', async (req, res) => {
  let username = req.body.username;
  await learningIsizuluRoute.insertPlayer(username);
  res.redirect(`/beginer?username=${username}`);
  console.log(username);
});

app.get('/beginer', async (req, res) => {
  const username = req.query.username;
  res.render('beginer', { username });
});
app.post('/begstage2', async (req, res) => {
  let username = req.params.username;
  await learningIsizuluRoute.insertPlayer(username);
  res.redirect(`/begstage2?username=${username}`);
  console.log(username);
});

app.get('/begstage2', async(req, res) =>{
 res.render('begstage2');
});

app.post('/begstage3', async (req, res) => {
  let username = req.params.username;
  await learningIsizuluRoute.insertPlayer(username);
  res.redirect(`/begstage3?username=${username}`);
  console.log(username);
});

app.get('/begstage3', async(req, res) =>{
 res.render('begstage3');
});



//route for the begginner level
  // app.get('/beginer',async (req, res)=> {
  //   const getBegginnerLevel =  await learningIsizuluRoute.getBeginnerLevel()
  //   let userId = 1;
  //   let level = 'beginner';
  //   let username = 'Dr Smit';
  //   let stage1, stage2, stage3;
  //   // Convert the data to JSON
  //   const getBeginnerLevelJson = JSON.stringify(getBegginnerLevel);
  
  //   for(var i = 0 ; i < getBegginnerLevel.length ; i++){
  //     let stage = getBegginnerLevel[i]
  //     if(stage.words === 'Sawubona'){
  //       stage1 = stage.words
  //       let updateUserProgress =  await learningIsizuluRoute.updateUserProgress(userId,username, stage1, level)
  //     } else if(stage.words === 'Unjani?'){
  //       stage2 = stage.words
  //       let updateUserProgress =  await learningIsizuluRoute.updateUserProgress(userId,username, stage2, level)
  //     } else if(stage.words === 'Ngiyaphila'){
  //       stage3 = stage.words
  //       let updateUserProgress =  await learningIsizuluRoute.updateUserProgress(userId,username, stage3, level)
  //       console.log(updateUserProgress)
  //     }
  //   }
  
  //   // store the translations
  //   let translations = ['HELLO', 'HOW ARE YOU', 'I AM FINE'];
  
  //   //  store the stages
  //   let stagesArray = [stage1, stage2, stage3];
  
  //   // Create an empty array to store the h6 elements
  //   let h6Elements = [];
  
  //   for(let i = 0; i < stagesArray.length; i++) {
  //     // Create the h6 element for the current stage
  //     let h6Element = `<h6>${stagesArray[i]} means ${translations[i]}</h6>`;
  
  
  //     h6Elements.push(h6Element);
  //   }
  //   console.log({
  //     getBeginnerLevelJson,
  //     getBegginnerLevel,
  //     stage1,
  //     stage2, 
  //     stage3,
  //     h6Elements
  //   })
  //   res.render('beginer',{
  //     getBeginnerLevelJson,
  //     getBegginnerLevel,
  //     stage1,
  //     stage2, 
  //     stage3,
  //     h6Elements,
  //     username
  //   })
  // });

// Route for the intermediate level
// app.get('/intermediate', async (req, res) => {
//   const getIntermediateLevel = await learningIsizuluRoute.getIntermediateLevel();
//   const username = 'Dr Smit';
//   const level = 'intermediate';
//   const userId = 1;
//   let stage1;
//   let stage2;
//   let stage3;

//   // Loop through the intermediate level stages
//   for (let i = 0; i < getIntermediateLevel.length; i++) {
//     let stages = getIntermediateLevel[i];
    
//     if (stages === 'Sawubona, unjani?') {
//       stage1 = stages;
//       let updateUserProgress = await learningIsizuluRoute.updateUserProgress(userId, username, stage1, level);
//     } else if (stages === 'Ngiyaphila, wena unjani?') {
//       stage2 = stages;
//       let updateUserProgress = await learningIsizuluRoute.updateUserProgress(userId, username, stage2, level);
//     } else if (stages === 'Ubani igama lakho?') {
//       stage3 = stages;
//       let updateUserProgress = await learningIsizuluRoute.updateUserProgress(userId, username, stage3, level);
//     }
//   }

//   res.render('intermediate', {
//     getIntermediateLevel,
//     stage1,
//     stage2,
//     stage3,
//     username
//   });
// });

// app.post('/intermediate', async(req, res)=>{
//   let username = req.body.username
//   await learningIsizuluRoute.insertPlayer(username)
//     res.redirect(`intermediate`)
// });

app.post('/intermediate', async (req, res) => {
  let username = req.body.username;
  await learningIsizuluRoute.insertPlayer(username);
  res.redirect(`/intermediate?username=${username}`);
  console.log(username)
});

app.get('/intermediate', async (req, res) => {
  const username = req.query.username;
  res.render('intermediate', { username });
});

app.post('/interstage3', async (req, res) => {
  let username = req.params.username;
  await learningIsizuluRoute.insertPlayer(username);
  res.redirect(`/interstage3?username=${username}`);
  console.log(username)
});

app.get('/interstage3', async(req, res)=>{
  res.render('interstage3')
});

app.post('/intermediate2', async (req, res) => {
  let username = req.params.username;
  await learningIsizuluRoute.insertPlayer(username);
  res.redirect(`/intermediate2?username=${username}`);
  console.log(username)
});

app.get('/intermediate2', async(req, res)=>{
  res.render('intermediate2')
});

// // Route for the progress page
// app.get('/progress', async (req, res) => {
//   const username = 'Dr Smit'; 
//   const playerProgress = await learningIsizuluRoute.getUserProgress(username);

//   res.render('progress', {
//     playerProgress
//   });
// });

app.get('/progress', async (req, res) => {
  const username = 'Dr Smit'; 
  const playerProgress = await learningIsizuluRoute.getUserProgress(username);

  res.render('progress', {
      playerProgress,
      username
  });
});


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('App started at port', PORT);
});


