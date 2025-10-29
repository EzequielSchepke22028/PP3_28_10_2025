const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'Users', required: true },
title: String,
url: String,
description: String,
createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Video', videoSchema);


/*const videoSchema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
title: String,
url: String,
description: String,
createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Video', videoSchema);*/

/*const mongoose = require('mongoose');

const videoSchema = new mongoose.Schema({
  title: String,
  url: String,
  description: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Video', videoSchema);*/
