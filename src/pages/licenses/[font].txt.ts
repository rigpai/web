// The license of each font, which has to travel with the font files. The text is the design system's own copy.
import atkinson from '../../../vendor/rigpai/design/tokens/fonts/atkinson-hyperlegible-next/LICENSE?raw';
import plexMono from '../../../vendor/rigpai/design/tokens/fonts/ibm-plex-mono/LICENSE?raw';
import sourceSerif from '../../../vendor/rigpai/design/tokens/fonts/source-serif-4/LICENSE?raw';

const licenses: Record<string, string> = {
	'atkinson-hyperlegible-next': atkinson,
	'ibm-plex-mono': plexMono,
	'source-serif-4': sourceSerif,
};

export const getStaticPaths = () => Object.keys(licenses).map((font) => ({ params: { font } }));

export const GET = ({ params }: { params: { font: string } }) =>
	new Response(licenses[params.font], { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
