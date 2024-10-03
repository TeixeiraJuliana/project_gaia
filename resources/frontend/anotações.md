		// "frontend": {
		// 	"projectType": "application",
		// 	"schematics": {},
		// 	"root": "",
		// 	"sourceRoot": "src",
		// 	"prefix": "app",
		// 	"architect": {
		// 		"build": {
		// 			"builder": "ngx-build-plus:browser",
		// 			"options": {
		// 				"outputPath": "dist/frontend",
		// 				"index": "src/index.html",
		// 				"main": "src/main.ts",
		// 				"polyfills": [
		// 					"zone.js"
		// 				],
		// 				"tsConfig": "tsconfig.app.json",
		// 				"assets": [
		// 					"src/favicon.ico",
		// 					"src/assets"
		// 				],
		// 				"styles": [
		// 					"src/styles.css"
		// 				],
		// 				"scripts": [],
		// 				"extraWebpackConfig": "webpack.config.js",
		// 				"commonChunk": false
		// 			},
		// 			"configurations": {
		// 				"production": {
		// 					"budgets": [
		// 						{
		// 							"type": "initial",
		// 							"maximumWarning": "500kb",
		// 							"maximumError": "1mb"
		// 						},
		// 						{
		// 							"type": "anyComponentStyle",
		// 							"maximumWarning": "2kb",
		// 							"maximumError": "4kb"
		// 						}
		// 					],
		// 					"outputHashing": "all",
		// 					"extraWebpackConfig": "webpack.prod.config.js"
		// 				},
		// 				"development": {
		// 					"buildOptimizer": false,
		// 					"optimization": false,
		// 					"vendorChunk": true,
		// 					"extractLicenses": false,
		// 					"sourceMap": true,
		// 					"namedChunks": true
		// 				}
		// 			},
		// 			"defaultConfiguration": "production"
		// 		},
		// 		"serve": {
		// 			"builder": "ngx-build-plus:dev-server",
		// 			"configurations": {
		// 				"production": {
		// 					"browserTarget": "frontend:build:production",
		// 					"extraWebpackConfig": "webpack.prod.config.js"
		// 				},
		// 				"development": {
		// 					"browserTarget": "frontend:build:development"
		// 				}
		// 			},
		// 			"defaultConfiguration": "development",
		// 			"options": {
		// 				"port": 4400,
		// 				"publicHost": "http://localhost:4400",
		// 				"extraWebpackConfig": "webpack.config.js"
		// 			}
		// 		},
		// 		"extract-i18n": {
		// 			"builder": "ngx-build-plus:extract-i18n",
		// 			"options": {
		// 				"browserTarget": "frontend:build",
		// 				"extraWebpackConfig": "webpack.config.js"
		// 			}
		// 		},
		// 		"test": {
		// 			"builder": "@angular-devkit/build-angular:karma",
		// 			"options": {
		// 				"polyfills": [
		// 					"zone.js",
		// 					"zone.js/testing"
		// 				],
		// 				"tsConfig": "tsconfig.spec.json",
		// 				"assets": [
		// 					"src/favicon.ico",
		// 					"src/assets"
		// 				],
		// 				"styles": [
		// 					"src/styles.css"
		// 				],
		// 				"scripts": []
		// 			}
		// 		}
		// 	}
		// },