export type VideoFrameItem = {
  id: string;
  src: string;
  alt: string;
  label: string;
  tone: string;
};

export const VIDEO_ROW_IMAGES: VideoFrameItem[][] = [
  [
    { id: 'f1', src: '/media/video/film-01.webp', alt: 'Concept cinematic landscape frame', label: 'CONCEPT 01', tone: 'from-[#3b1c2a] via-[#1a141a] to-[#e94f86]/30' },
    { id: 'f2', src: '/media/video/film-02.webp', alt: 'Concept product video frame', label: 'CONCEPT 02', tone: 'from-[#2a1f14] via-[#141418] to-[#ebcb63]/30' },
    { id: 'f3', src: '/media/video/film-03.webp', alt: 'Cherry blossom motion scene concept', label: 'CONCEPT 03', tone: 'from-[#351828] via-[#17121a] to-[#f3a7c4]/35' },
    { id: 'f4', src: '/media/video/film-04.webp', alt: 'Studio production concept frame', label: 'CONCEPT 04', tone: 'from-[#231c15] via-[#111116] to-[#ebcb63]/25' },
    { id: 'f5', src: '/media/video/film-05.webp', alt: 'Colour grading concept frame', label: 'CONCEPT 05', tone: 'from-[#2e1624] via-[#141118] to-[#e94f86]/25' },
  ],
  [
    { id: 'e1', src: '/media/video/edit-01.webp', alt: 'Editing timeline concept', label: 'EDIT 01', tone: 'from-[#292014] via-[#141418] to-[#ebcb63]/35' },
    { id: 'e2', src: '/media/video/edit-02.webp', alt: 'Camera production concept', label: 'EDIT 02', tone: 'from-[#331a26] via-[#161218] to-[#f3a7c4]/30' },
    { id: 'e3', src: '/media/video/edit-03.webp', alt: 'Motion graphics concept frame', label: 'EDIT 03', tone: 'from-[#241b14] via-[#111116] to-[#ebcb63]/30' },
    { id: 'e4', src: '/media/video/edit-04.webp', alt: 'Cinematic close-up concept', label: 'EDIT 04', tone: 'from-[#381929] via-[#16121a] to-[#e94f86]/30' },
    { id: 'e5', src: '/media/video/edit-05.webp', alt: 'Film production concept', label: 'EDIT 05', tone: 'from-[#281e15] via-[#121216] to-[#ebcb63]/25' },
  ],
  [
    { id: 's1', src: '/media/video/story-01.webp', alt: 'Brand story concept frame', label: 'STORY 01', tone: 'from-[#341826] via-[#141116] to-[#f3a7c4]/30' },
    { id: 's2', src: '/media/video/story-02.webp', alt: 'Studio lighting concept', label: 'STORY 02', tone: 'from-[#2b2114] via-[#141418] to-[#ebcb63]/30' },
    { id: 's3', src: '/media/video/story-03.webp', alt: 'Landscape film concept', label: 'STORY 03', tone: 'from-[#2e1624] via-[#151218] to-[#e94f86]/35' },
    { id: 's4', src: '/media/video/story-04.webp', alt: 'Video colour grade concept', label: 'STORY 04', tone: 'from-[#241d15] via-[#111116] to-[#ebcb63]/25' },
    { id: 's5', src: '/media/video/story-05.webp', alt: 'Motion design concept frame', label: 'STORY 05', tone: 'from-[#321928] via-[#141116] to-[#f3a7c4]/30' },
  ],
];

