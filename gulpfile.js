
let child_process = require('child_process')
let gulp = require('gulp');

gulp.task('recompile', function () {
	// 做一些事
	try {
		child_process.exec('tsc')
	} catch (e) {
		console.error(e)
	}
});

gulp.task('default', function () {
	// 做一些事
	gulp.watch('./*.ts', ['recompile']);
	gulp.watch('./webgl/*.ts', ['recompile']);
});
