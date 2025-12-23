const { createApp } = Vue;

createApp({
    //This is the data
    data() {
        return {
            mood: "Unkown"
        }
    },
    //Actions our app can take
    methods: {
        updateMood(newMood) {
            this.mood = newMood
        }
    }
}).mount('#app')