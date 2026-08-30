package backend.dto;

import java.util.List;

public class CareerRecommendationResponse {

    private String primaryRecommendation;
    private List<String> recommendedCareers;

    public CareerRecommendationResponse() {
    }

    public CareerRecommendationResponse(
            String primaryRecommendation,
            List<String> recommendedCareers) {

        this.primaryRecommendation = primaryRecommendation;
        this.recommendedCareers = recommendedCareers;
    }

    public String getPrimaryRecommendation() {
        return primaryRecommendation;
    }

    public void setPrimaryRecommendation(String primaryRecommendation) {
        this.primaryRecommendation = primaryRecommendation;
    }

    public List<String> getRecommendedCareers() {
        return recommendedCareers;
    }

    public void setRecommendedCareers(List<String> recommendedCareers) {
        this.recommendedCareers = recommendedCareers;
    }
}