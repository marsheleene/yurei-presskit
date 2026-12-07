import ImageItem from '@/Components/ImageItem'
import Spacing from '@/Components/Spacing';

import AwardStunfest from '@/Images/award-stunfest.png'

function Awards() {
  return (
    <>
      <h2 id="awards">Awards</h2>

      <h3>Busan Indie Connect 2026 (Rookies Division)</h3>

      <ul>
        <li><b>Winner: Rising Star</b></li>
        <li><b>Winner: Excellence in Audio</b></li>
        <li>Nominated: Jury Prize</li>
        <li>Nominated: Excellence in Game Design</li>
        <li>Nominated: Excellence in Narrative</li>
        <li>Nominated: Excellence in Art</li>
        <li>Nominated: Excellence in Experimental</li>
      </ul>

      <Spacing />

      <iframe src="https://www.youtube.com/embed/TIpxXxZ-_dM?start=8187" className="block w-full max-w-[28rem] aspect-video mx-auto" title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen></iframe>

      <Spacing />

      <h3>Stunfest 2026</h3>

      <ul>
        <li><b>Winner: Jury's Promising Talent</b></li>
      </ul>
      <ImageItem src={AwardStunfest} alt="Jury's Promising Talent<" center imageClassName="max-w-xs mx-auto"/>
    </>
  );
}

export default Awards;
