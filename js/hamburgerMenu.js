const openMenuButton = document.getElementById('open-hamburger-menu')
const closeMenuButton = document.getElementById('close-hamburger-menu')
const menuBackdrop = document.getElementById('backdrop')
const menuLinks = document.querySelectorAll('.mobile-nav-item')

const isMenuOpen = () => menuBackdrop.classList.contains('open')

const setMenuState = open => {
	menuBackdrop.classList.toggle('open', open)
	document.body.classList.toggle('no-scroll', open)
	openMenuButton.setAttribute('aria-expanded', String(open))

	if (open) {
		closeMenuButton.focus()
	} else {
		openMenuButton.focus({ preventScroll: true })
	}
}

export const setupMobileMenu = () => {
	openMenuButton.addEventListener('click', () => setMenuState(true))
	closeMenuButton.addEventListener('click', () => setMenuState(false))

	menuBackdrop.addEventListener('click', e => {
		if (e.target === e.currentTarget) {
			setMenuState(false)
		}
	})

	menuLinks.forEach(link => link.addEventListener('click', () => setMenuState(false)))

	document.addEventListener('keydown', e => {
		if (e.key === 'Escape' && isMenuOpen()) {
			setMenuState(false)
		}
	})

	window.matchMedia('(min-width: 861px)').addEventListener('change', e => {
		if (e.matches && isMenuOpen()) {
			setMenuState(false)
		}
	})
}
