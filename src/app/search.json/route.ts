import { sections } from '@/content';
import { buildIndex } from '@/lib/units';

export const dynamic = 'force-static';

export function GET() {
  return Response.json(buildIndex(sections));
}
