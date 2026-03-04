const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');

module.exports = {
  mode: 'development',
  entry: './index.js',
  output: {
    path: path.resolve(__dirname, 'docs'),
    clean: true,
  },
  plugins: [new HtmlWebpackPlugin()], // Generates the index.html for us
};
