const header = document.getElementById('header')

const updateHeader = () => {
	header.classList.toggle('header-background', window.scrollY > 0)
}

export const setupHeader = () => {
	updateHeader()
	window.addEventListener('scroll', updateHeader, { passive: true })
}
