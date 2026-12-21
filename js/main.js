import { setupHeader } from './header.js'
import { setupMobileMenu } from './hamburgerMenu.js'
import { setupReveal } from './reveal.js'

const setupCurrentYear = () => {
	document.querySelectorAll('[data-current-year]').forEach(element => {
		element.textContent = String(new Date().getFullYear())
	})
}

const init = () => {
	setupHeader()
	setupMobileMenu()
	setupReveal()
	setupCurrentYear()
}

document.addEventListener('DOMContentLoaded', init)
