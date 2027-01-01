'use client';

import { useState } from 'react';
import { Play } from '@phosphor-icons/react';

export type VideoEmbedProps = {
  youtubeId: string;
  /** What the video shows, for the button and the frame's title. */
  label: string;
  /** The still behind the play button. Without one the panel is a
   *  plain navy box, which is what the reference page shows. */
  cover?: string;
};

/**
 * A cover with a play button, and nothing else until you press it.
 *
 * No YouTube script, iframe or cookie is loaded on page view: the
 * embed is only mounted on the click, and from youtube-nocookie.com.
 * That keeps a third party out of every visit to the case study and
 * saves the half-megabyte the player costs.
 */
export default function VideoEmbed({ youtubeId, label, cover }: VideoEmbedProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        className="case-video"
        src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
        title={label}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  return (
    <button
      type="button"
      className="case-video case-video--cover"
      onClick={() => setPlaying(true)}
      aria-label={`Play: ${label}`}
      /* The still is a background rather than an <img>, so the
         button has one child and the play circle can sit dead
         centre of it with no wrapper. */
      style={cover ? { backgroundImage: `url(${cover})` } : undefined}
    >
      <span className="case-video__play" aria-hidden>
        <Play size={32} weight="fill" />
      </span>
    </button>
  );
}
