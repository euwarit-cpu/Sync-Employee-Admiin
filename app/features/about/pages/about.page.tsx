export default function AboutPage() {
	return (
		<div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900 text-slate-100 font-sans antialiased p-6">
			<div className="max-w-5xl mx-auto space-y-8">
				<header className="flex items-center gap-4">
					<div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-400 flex items-center justify-center font-bold text-slate-900">
						Spb
					</div>
					<div>
						<h1 className="text-3xl font-semibold">About Speedboy Studio</h1>
						<p className="text-slate-400 text-sm mt-1">
							We design delightful and reliable web products — fast. Design, build, and ship.
						</p>
					</div>
				</header>

				<main className="space-y-8">
					{/* Mission */}
					<section className="bg-slate-800/40 backdrop-blur-md rounded-xl p-6">
						<div className="grid md:grid-cols-12 gap-6">
							<div className="md:col-span-8 space-y-4">
								<div className="flex justify-between items-start">
									<div>
										<h2 className="text-xl font-semibold">Our mission</h2>
										<p className="text-slate-400 text-sm mt-1">
											Make thoughtful digital products that solve real problems and bring joy to users.
										</p>
									</div>
									<div className="text-slate-500 text-sm">Founded 2017</div>
								</div>

								<p>At Acme Studio we pair product strategy with pragmatic engineering. Our focus areas include:</p>
								<ul className="list-disc list-inside text-slate-400">
									<li>Design systems & accessible UI</li>
									<li>Performance-first web applications</li>
									<li>Product engineering for startups and design teams</li>
								</ul>

								<div className="flex flex-wrap gap-4 mt-4">
									<div className="bg-slate-700/40 p-3 rounded-lg text-center">
										<div className="text-lg font-bold">120+</div>
										<div className="text-slate-400 text-xs">Projects shipped</div>
									</div>
									<div className="bg-slate-700/40 p-3 rounded-lg text-center">
										<div className="text-lg font-bold">38</div>
										<div className="text-slate-400 text-xs">Team members</div>
									</div>
									<div className="bg-slate-700/40 p-3 rounded-lg text-center">
										<div className="text-lg font-bold">4.9/5</div>
										<div className="text-slate-400 text-xs">Avg client rating</div>
									</div>
								</div>

								<p className="text-slate-400 mt-4">
									We prefer small, cross-functional product teams and a feedback-driven process: research, prototype,
									ship, iterate.
								</p>
								<p>
									<strong>Core values:</strong> craft, clarity, empathy, and continuous improvement.
								</p>

								<div className="flex gap-3 mt-4 flex-wrap">
									<a
										href="#contact"
										className="bg-blue-600 text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-blue-500"
									>
										Work with us
									</a>
									<a
										href="#team"
										className="border border-slate-700 px-4 py-2 rounded-lg text-slate-200 hover:bg-slate-700/30"
									>
										Meet the team
									</a>
								</div>
							</div>

							<aside className="md:col-span-4 space-y-4">
								<div>
									<h3 className="font-semibold">Snapshot</h3>
									<p className="text-slate-400 text-sm">Remote-first • Privacy-focused • ISO-inspired processes</p>
								</div>

								<div>
									<h4 className="font-semibold">Quick facts</h4>
									<p className="text-slate-400 text-sm leading-relaxed">
										<strong>Headquarters:</strong> Bangkok, Thailand
										<br />
										<strong>Employees:</strong> 38
										<br />
										<strong>Clients:</strong> Startups & enterprise
									</p>
								</div>

								<div>
									<h4 className="font-semibold">Contact</h4>
									<address className="not-italic text-slate-400 text-sm">
										hello@acme.example
										<br />
										<a href="tel:+6680000000" className="underline">
											+66 80 000 0000
										</a>
									</address>
								</div>
							</aside>
						</div>
					</section>

					{/* Team */}
					<section id="team" className="bg-slate-800/40 rounded-xl p-6">
						<div className="flex justify-between items-center mb-4">
							<h2 className="text-xl font-semibold">Team</h2>
							<span className="text-slate-400 text-sm">Small & cross-functional</span>
						</div>

						<div className="flex flex-wrap gap-4">
							{[
								{
									name: "Alex Kim",
									role: "Co-founder & Product",
									img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop&crop=faces",
								},
								{
									name: "Maya Singh",
									role: "Design Lead",
									img: "https://images.unsplash.com/photo-1545996124-7a054b0e1a57?q=80&w=200&auto=format&fit=crop&crop=faces",
								},
								{
									name: "Sam Chen",
									role: "Engineering",
									img: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?q=80&w=200&auto=format&fit=crop&crop=faces",
								},
								{
									name: "Nora Lopez",
									role: "Operations",
									img: "https://images.unsplash.com/photo-1544005319-2b4f0a6e1b4a?q=80&w=200&auto=format&fit=crop&crop=faces",
								},
							].map((p) => (
								<div key={p.name} className="w-28 text-center bg-slate-700/30 p-3 rounded-lg">
									<img src={p.img} alt={p.name} className="w-14 h-14 rounded-lg mx-auto mb-2 object-cover" />
									<div className="font-semibold">{p.name}</div>
									<div className="text-xs text-slate-400">{p.role}</div>
								</div>
							))}
						</div>
					</section>

					{/* Timeline */}
					<section className="bg-slate-800/40 rounded-xl p-6">
						<div className="flex justify-between items-center mb-4">
							<h2 className="text-xl font-semibold">Timeline</h2>
							<span className="text-slate-400 text-sm">Highlights</span>
						</div>

						<div className="space-y-2">
							{[
								["2017", "Company founded in Bangkok by two product designers."],
								["2019", "Launched first design system used by 10 clients."],
								["2021", "Expanded remote-first team across SEA and EU."],
								["2024", "Reached 120+ projects shipped milestone."],
							].map(([year, text]) => (
								<div key={year} className="flex gap-3 items-start">
									<div className="w-3 h-3 bg-blue-600 rounded-full mt-1" />
									<div>
										<strong>{year}</strong> — {text}
									</div>
								</div>
							))}
						</div>
					</section>

					{/* Contact */}
					<section id="contact" className="bg-slate-800/40 rounded-xl p-6">
						<h2 className="text-xl font-semibold mb-2">Get in touch</h2>
						<p className="text-slate-400 mb-4">
							We take on a small number of partnerships each quarter. Tell us about your project.
						</p>

						<form action="/contact" method="post" className="flex flex-col gap-3 max-w-xl">
							<label className="flex flex-col">
								<span className="text-slate-400 text-sm">Name</span>
								<input
									name="name"
									type="text"
									required
									className="mt-1 p-3 rounded-lg border border-slate-700 bg-transparent focus:ring-2 focus:ring-blue-600"
								/>
							</label>
							<label className="flex flex-col">
								<span className="text-slate-400 text-sm">Email</span>
								<input
									name="email"
									type="email"
									required
									className="mt-1 p-3 rounded-lg border border-slate-700 bg-transparent focus:ring-2 focus:ring-blue-600"
								/>
							</label>
							<label className="flex flex-col">
								<span className="text-slate-400 text-sm">Message</span>
								<textarea
									name="message"
									rows={5}
									required
									className="mt-1 p-3 rounded-lg border border-slate-700 bg-transparent focus:ring-2 focus:ring-blue-600"
								/>
							</label>

							<div className="flex gap-3 mt-2">
								<button
									type="submit"
									className="bg-blue-600 text-slate-900 px-4 py-2 rounded-lg font-semibold hover:bg-blue-500"
								>
									Send message
								</button>
								<button
									type="reset"
									className="border border-slate-700 px-4 py-2 rounded-lg text-slate-200 hover:bg-slate-700/30"
								>
									Reset
								</button>
							</div>
						</form>
					</section>
				</main>

				<footer className="text-slate-500 text-xs flex justify-between flex-wrap gap-2 pt-4 border-t border-slate-800">
					<div>&copy; {new Date().getFullYear()} Acme Studio. All rights reserved.</div>
					<div>Built with care • Accessible markup • Privacy-first</div>
				</footer>
			</div>
		</div>
	)
}
