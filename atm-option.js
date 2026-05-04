function init() {
    const localPin = localStorage.getItem("isLogin")
    if (!localPin) {
        window.location.href = "http://127.0.0.1:5500/"
    }
}
function logout() {
    localStorage.clear()
    window.location.href = "http://127.0.0.1:5500/"
    
}
init()