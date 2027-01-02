"use strict";

window.onload = () => {
    new Database().getDatabase().then(database => {
        var myBenchmarks = [];
        var allKeyworkds = database.tags.tasks_types.concat(database.tags.networks).concat(database.tags.other);
        for (var [key, value] of Object.entries(database.resources)) {
            value["id"] = key;
            myBenchmarks.push(value);
            for(var i=0; i != value["keywords"].length; i++) {
                var k = value["keywords"][i];
                if(allKeyworkds.includes(k) == false) {
                    allKeyworkds.push(k);
                }
            }
        }
        myBenchmarks = myBenchmarks.sort((a, b) => -1 * (a["year"] - b["year"]));

        Vue.createApp({
            components: {
                benchmark: {
                    props: ["benchmark"],
                    template: `
                    <a class="list-group-item list-group-item-action" :href="benchmark.permalink" target="_blank">
                      <div class="d-flex w-100 justify-content-between">
                        <h5 class="mb-1">{{benchmark.name}}</h5>
                        <small><i class="bi bi-calendar-event-fill"></i> {{benchmark.year}}</small>
                      </div>
                      <p class="mb-1">
                        {{benchmark.desc}}
                      </p>
                    </a>
                    `
                },
                searchterm: {
                    props: ["text"],
                    emits: ["click-on-close"],
                    template: `
                    <button type="button" class="btn btn-primary rounded-pill" @click="() => $emit('click-on-close')">
                        "{{text}}" <i class="bi bi-x-circle-fill"></i>
                    </button>
                    `
                },
                pagination: {
                    props: ["currentPage", "numPages", "controls"],
                    emits: ["update:currentPage"],
                    computed: {
                        visiblePages() {
                            // Show at most 5 page numbers around the current page
                            var numVisible = Math.min(5, this.numPages);
                            var first = Math.min(
                                Math.max(this.currentPage - 2, 1),
                                this.numPages - numVisible + 1);
                            return Array.from({length: numVisible}, (_, i) => first + i);
                        },
                        firstLinks() {
                            return [
                                {label: "Go to first page", text: "«", page: 1},
                                {label: "Go to previous page", text: "‹", page: this.currentPage - 1}
                            ];
                        },
                        lastLinks() {
                            return [
                                {label: "Go to next page", text: "›", page: this.currentPage + 1},
                                {label: "Go to last page", text: "»", page: this.numPages}
                            ];
                        }
                    },
                    template: `
                    <nav aria-label="Pagination">
                      <ul class="pagination justify-content-center">
                        <li v-for="link in firstLinks" :key="link.label" class="page-item" :class="{disabled: currentPage <= 1}">
                          <button type="button" class="page-link" :aria-label="link.label" :aria-controls="controls"
                            :disabled="currentPage <= 1" @click="$emit('update:currentPage', link.page)">{{link.text}}</button>
                        </li>
                        <li v-for="page in visiblePages" :key="page" class="page-item" :class="{active: page === currentPage}">
                          <button type="button" class="page-link" :aria-label="'Go to page ' + page" :aria-controls="controls"
                            :aria-current="page === currentPage ? 'page' : null"
                            @click="$emit('update:currentPage', page)">{{page}}</button>
                        </li>
                        <li v-for="link in lastLinks" :key="link.label" class="page-item" :class="{disabled: currentPage >= numPages}">
                          <button type="button" class="page-link" :aria-label="link.label" :aria-controls="controls"
                            :disabled="currentPage >= numPages" @click="$emit('update:currentPage', link.page)">{{link.text}}</button>
                        </li>
                      </ul>
                    </nav>
                    `
                }
            },
            data() {
                return {
                    allTagsTasks: database.tags.tasks_types,
                    allTagsNetworks: database.tags.networks,
                    allTagsOther: database.tags.other,
                    activeTags: [],
                    searchText: "",
                    allSearchTexts: [],
                    queryPredictions: allKeyworkds,
                    allBenchmarks: myBenchmarks,
                    benchmarks: myBenchmarks,
                    currentPage: 1,
                    perPage: 7
                };
            },
            computed: {
                slicedBenchmarks() {
                    return this.benchmarks.slice(
                        (this.currentPage - 1) * this.perPage,
                        this.currentPage * this.perPage);
                },
                numPages() {
                    return Math.ceil(this.benchmarks.length / this.perPage);
                }
            },
            methods: {
                onClickOnTag(tagId) {
                    if(this.activeTags.includes(tagId)) {
                        this.activeTags.splice(this.activeTags.indexOf(tagId), 1);
                    }
                    else {
                        this.activeTags.push(tagId);
                    }

                    this.filterBenchmarks();
                },
                onRemoveSearchText(searchText) {
                    this.allSearchTexts.splice(this.allSearchTexts.indexOf(searchText), 1);
                    
                    this.filterBenchmarks();
                },
                onClickSearch() {
                    if(this.searchText != "") {
                        this.allSearchTexts.push(this.searchText);
                        this.searchText = "";
    
                        this.filterBenchmarks()
                    }
                },
                filterBenchmarks() {
                    var benchmarks = this.allBenchmarks;

                    if(this.activeTags.length != 0) {
                        // Filter by tags
                        benchmarks = benchmarks.filter((b) => {
                            return this.activeTags.every((t) => b.tags.includes(t));
                        });
                    }
                    if(this.allSearchTexts.length != 0) {
                        // Filter by search texts
                        for(var i=0; i != this.allSearchTexts.length; i++) {
                            var searchKeywords = this.allSearchTexts[i].split(" ");

                            benchmarks = benchmarks.filter((b) => searchKeywords.some((k) => {
                                var _k = k.toLowerCase();
                                return b.tags.some(item => item.toLowerCase().includes(_k))|
                                    b.keywords.some(item => item.toLowerCase().includes(_k)) |
                                    b.name.toLowerCase().includes(_k) |
                                    b.desc.toLowerCase().includes(_k);
                            }));
                        }
                    }

                    this.benchmarks = benchmarks

                    this.currentPage = 1;
                }
            }
        }).mount("#app");
    });
}