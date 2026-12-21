export const setupReveal = () => {
	const elements = document.querySelectorAll('.reveal')

	if (!('IntersectionObserver' in window)) {
		elements.forEach(element => element.classList.add('visible'))
		return
	}

	const observer = new IntersectionObserver(
		entries => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					entry.target.classList.add('visible')
					observer.unobserve(entry.target)
				}
			})
		},
		{ rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
	)

	elements.forEach(element => observer.observe(element))
}
