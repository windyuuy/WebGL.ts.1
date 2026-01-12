{
	function initTest() {
		window.__test__ = false
	}
	initTest()

	const testlib = window.testlib || {}
	window.testlib = testlib
}
