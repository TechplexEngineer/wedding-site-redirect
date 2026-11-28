export default {
	fetch(request: Request) {
		const incoming = new URL(request.url);
		const destination = new URL(
			"https://www.zola.com/wedding/doyleyoutakeblake",
		);
		destination.pathname += incoming.pathname === "/" ? "" : incoming.pathname;
		destination.search = incoming.search;

		return Response.redirect(destination.toString(), 307);
	},
} satisfies ExportedHandler;
