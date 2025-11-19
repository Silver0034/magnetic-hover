const path = require('path')
const TerserPlugin = require('terser-webpack-plugin')

module.exports = {
	entry: './magnetic-hover.js',
	output: {
		filename: 'magnetic-hover.min.js',
		path: path.resolve(__dirname, '')
	},
	module: {
		rules: [
			{
				test: /\.js$/,
				exclude: /node_modules/,
				use: {
					loader: 'babel-loader',
					options: {
						presets: ['@babel/preset-env']
					}
				}
			}
		]
	},
	optimization: {
		minimize: true,
		minimizer: [new TerserPlugin()]
	},
	mode: 'production'
}
