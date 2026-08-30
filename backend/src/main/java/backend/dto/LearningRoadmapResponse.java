package backend.dto;

import java.util.List;

public class LearningRoadmapResponse {

    private String career;
    private String duration;
    private List<RoadmapPhase> phases;

    public LearningRoadmapResponse(
            String career,
            String duration,
            List<RoadmapPhase> phases) {

        this.career = career;
        this.duration = duration;
        this.phases = phases;
    }

    public String getCareer() {
        return career;
    }

    public String getDuration() {
        return duration;
    }

    public List<RoadmapPhase> getPhases() {
        return phases;
    }

    public static class RoadmapPhase {

        private int phase;
        private String title;
        private List<String> topics;

        public RoadmapPhase(
                int phase,
                String title,
                List<String> topics) {

            this.phase = phase;
            this.title = title;
            this.topics = topics;
        }

        public int getPhase() {
            return phase;
        }

        public String getTitle() {
            return title;
        }

        public List<String> getTopics() {
            return topics;
        }
    }
}