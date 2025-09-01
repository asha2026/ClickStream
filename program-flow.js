// Logic for the separate program-flow.html page
document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const programId = urlParams.get('program');
    const subCardName = urlParams.get('subcard');

    const flowData = {
        melange: {
            title: 'Melange',
            subCards: {
                'Sports': {
                    flows: [
                        {
                            title: 'Runners Club', steps: ['Session Details', 'Record', 'Leaderboards', 'Import Activities', 'Check-in', 'Quick Help', 'Reports', 'Participants List', 'Our Coaches', 'Follow Friends', 'Photos & Videos', 'Suggestions', 'POCs'],

                        },
                        { title: 'TT Tournament', steps: ['RSVP', 'Check-in', 'Tourney Rules', 'Instructions', 'Leaderboards', 'Photos & Videos', 'POCs', 'Quick Help'] }
                    ]
                },
                'Think Green': {
                    flows: [
                        { title: 'Directory', steps: ['Directories '] },
                        { title: 'Upload Photos', steps: ['Choose Videos', 'Choose Photos', 'Post'] }
                    ]
                },
                'Culture & Fun': {
                    flows: [
                        { title: 'Directory', steps: ['Directories '] },
                        { title: 'One Minute Games', steps: [] },
                        { title: 'Tambola Winners', steps: [] },
                        { title: 'Volunteering', steps: [] },
                    ]
                },
                'Carelon Library': {
                    flows: [
                        { title: 'Books at Work', steps: [] },
                        { title: 'Readers Club Meet', steps: [] },
                        { title: 'Directory', steps: [] }
                    ]
                },
                'ArtiZen': {
                    flows: [
                        { title: 'Directory', steps: [] },
                        { title: 'Follow Friends', steps: [] }
                    ]
                },
                'Swara': {
                    flows: [
                        { title: 'Calendar', steps: [] },
                        { title: 'Nomination for Volunteering', steps: [] }
                    ]
                },
                'Toastmaster': {
                    flows: [
                        { title: 'Next Meeting', steps: [] },
                        { title: 'Post Updates', steps: [] }
                    ]
                }
            }
        },
        'emergency-care': {
            title: 'Emergency Care Room Services',
            subCards: {
                'Quick Schedule': {
                    flows: [
                        { title: 'Quick Schedule', steps: [
                            { name: 'Quick Schedule Form', cs: '2010101' },
                            { name: 'Submit', cs: '2010102' },
                            { name: 'Change Response', cs: '2010103' },
                            { name: 'Form', cs: '2010104' },
                            { name: 'Saved', cs: '2010105' }
                        ] }
                    ]
                }
            }
        },
        'well-being': {
            title: 'Well-Being',
            subCards: {
                'Stepathon 2.0': {
                    flows: [
                        //{ title: 'Enroll', steps: ['Enroll', 'Enroll Form', 'Change RSVP'] },
                        { title: 'Record', steps: [{ name: 'Record', cs: '2030101' }, { name: 'Step Counter', cs: '2030102' }, { name: 'Start', cs: '2030103' }, { name: 'Stop', cs: '2030104' }, { name: 'Finish', cs: '2030105' }, { name: 'Upload/Discard', cs: '2030106' }, { name: 'Home', cs: '2030107' }] },
                        { title: 'Leaderboards', steps: [{ name: 'Overall Leaderboards', cs: '2030201' }, { name: 'Overall Leaderboard list', cs: '2030202' }, { name: 'Activity in privacy mode', cs: '2030203' }, { name: 'Ok', cs: '2030204' }] },
                        { title: 'Import Activities', steps: [{ name: 'Import Activities', cs: '2030301' }, { name: 'Import Activities from', cs: '2030302' }] },
                        //{ title: 'Photos & Videos', steps: ['Photos & Videos', 'Upload', 'post photo/video', 'view or Like', 'post', 'Like', 'Comment', 'Report', 'Video player'] },


                    ]
                }
            }
        },
        'meet-ups': {
            title: 'My Meet-Ups',
            subCards: {
                // MODIFICATION: Replaced 'View More' with individual sub-card definitions.
                'Scheduled My Meet-up': {
                    flows: [
                        { title: 'Scheduled My Meet-up', steps: [{ name: 'Scheduled My Meet-up', cs: '2040101' }, { name: 'Create Meet-up', cs: '2040102' }] }
                    ]
                },
                'Happening Around Me!': {
                    flows: [
                        { title: 'Happening Around Me!', steps: [{ name: 'Happening Around Me!', cs: '2040201' }, { name: 'Previous', cs: '2040202' }, { name: 'Next', cs: '2040203' }] }
                    ]
                },
                'Appoint a Delegate': {
                    flows: [
                        { title: 'Appoint a Delegate', steps: [{ name: 'Appoint a Delegate', cs: '2040301' }, { name: 'Appoint', cs: '2040302' }] }
                    ]
                }
            }
        },
        'purple-studio': {
            title: 'Purple Studio',
            subCards: {
                // MODIFICATION: 'View Details' is removed, leaving direct access to sub-cards.
                'Purple Pixels': {
                    flows: [
                        { title: 'In Conversation with', steps: [{ name: 'User Posts', cs: '2060101' }, { name: 'Activity Details', cs: '2060102' }, { name: 'Video Player', cs: '2060103' }, { name: 'Search', cs: '2060104' }, { name: 'Like', cs: '2060105' }, { name: 'Comment', cs: '2060106' }, { name: 'Report', cs: '2060107' }] }
                    ]
                },
                'Purple Beats': {
                    flows: [
                        { title: 'CGS India Voice', steps: [{ name: 'User Posts', cs: '2060201' }, { name: 'Activity Details', cs: '2060202' }, { name: 'Audio Player', cs: '2060203' }, { name: 'Search', cs: '2060204' }, { name: 'Like', cs: '2060205' }, { name: 'Comment', cs: '2060206' }, { name: 'Report', cs: '2060207' }] }
                    ]
                }
            }
        },
        'leadership': {
            title: 'Leadership Programs',
            subCards: {
                'Adjudication Knowledge bytes': {
                    flows: [
                        { title: 'Adjudication', steps: ['Nominate', 'RSVP',] }
                    ]
                }
            }
        },
        'human-resources': {
            title: 'Human Resources',
            subCards: {
                'mySkills': {
                    flows: [
                        { title: 'mySkills', steps: [{ name: 'Testimonials', cs: '2020101' }, { name: 'User Posts', cs: '2020102' }, { name: 'Activity Details', cs: '2020103' }, { name: 'Video Player', cs: '2020104' }, { name: 'Search', cs: '2020105' }, { name: 'Like', cs: '2020106' }, { name: 'Comment', cs: '2020107' }, { name: 'Report', cs: '2020108' }] }
                    ]
                },
                'Video Testimonials': {
                    flows: [
                        { title: 'Video Testimonials', steps: [{ name: 'User Posts', cs: '2020201' }, { name: 'Activity Details', cs: '2020202' }, { name: 'Video Player', cs: '2020203' }, { name: 'Search', cs: '2020204' }, { name: 'Like', cs: '2020205' }, { name: 'Comment', cs: '2020206' }, { name: 'Report', cs: '2020207' }] }
                    ]
                },
                'Learning Academy': {
                    flows: [
                        { title: 'Career Talks', steps: [{ name: 'Career Talks', cs: '202030101' }, { name: 'User Posts', cs: '202030102' }, { name: 'Career Talks', cs: '202030103' }, { name: 'Activity Details', cs: '202030104' }, { name: 'Video Player', cs: '202030105' }, { name: 'Search', cs: '202030106' }, { name: 'Like', cs: '202030107' }, { name: 'Comment', cs: '202030108' }, { name: 'Report', cs: '202030109' }] },
                        { title: 'Project Gurukul', steps: [{ name: 'CAISY', cs: '202030201' }, { name: 'Learning Resource', cs: '202030202' }] },
                        { title: 'CAISY', steps: [{ name: 'CAISY Presentation', cs: '20203020101' }, { name: 'CAISY Demo Recording', cs: '20203020102' }] },
                        { title: 'Learning Resource', steps: [{ name: 'Learning Resources', cs: '20203020201' }, { name: 'Being a GreatPeople Manager', cs: '20203020202' }, { name: 'First Time Manager', cs: '20203020203' }, { name: 'Mid-level Manager', cs: '20203020204' }, { name: 'Leadership Development Core Journey', cs: '20203020205' }] },
                        { title: 'Learning Quiz', steps: [{ name: 'Leaderboard', cs: '202030301' }, { name: 'League Leaderboard', cs: '202030302' }, { name: 'Search', cs: '202030303' }, { name: 'Previous', cs: '202030304' }, { name: 'Next', cs: '202030305' }] },
                        { title: 'Announcements', steps: [{ name: 'User Post', cs: '202030401' }, { name: 'Like', cs: '202030402' }, { name: 'Comment', cs: '202030403' }, { name: 'Report', cs: '202030404' }, { name: 'Profile', cs: '202030405' }, { name: 'Report/Block', cs: '202030406' }, { name: 'Following/Followers', cs: '202030407' }, { name: 'Follow', cs: '202030408' }] },
                        { title: "What's New", steps: [{ name: 'User Post', cs: '202030501' }, { name: 'Like', cs: '202030502' }, { name: 'Comment', cs: '202030503' }, { name: 'Report', cs: '202030504' }, { name: 'Profile', cs: '202030505' }, { name: 'Report/Block', cs: '202030506' }, { name: 'Following/Followers', cs: '202030507' }, { name: 'Follow', cs: '202030508' }] },
                        { title: 'Thought For The Week', steps: [{ name: 'User Post', cs: '202030601' }, { name: 'Like', cs: '202030602' }, { name: 'Comment', cs: '202030603' }, { name: 'Report', cs: '202030604' }, { name: 'Profile', cs: '202030605' }, { name: 'Report/Block', cs: '202030606' }, { name: 'Following/Followers', cs: '202030607' }, { name: 'Follow', cs: '202030608' }] },


                    ]
                },
            }
        }
    };

    const program = flowData[programId];
    const subCard = program ? program.subCards[subCardName] : null;

    if (program && subCard) {
        renderPage(programId, program, subCardName, subCard);
    } else {
        document.getElementById('flow-detail-content').innerHTML = '<h1>Content not found</h1><p>The requested program or flow could not be found.</p>';
    }
});

function renderPage(programId, program, subCardName, subCard) {
    // Set Titles
    const programTitleEl = document.getElementById('program-title');
    programTitleEl.textContent = program.title;
    document.title = `${subCardName} - ${program.title}`;

    // Render Breadcrumb
    const breadcrumbNav = document.getElementById('breadcrumb-nav');
    breadcrumbNav.innerHTML = `
        <a href="index.html?page=programs">Programs</a>
        <span class="mx-2">></span>
        <a href="index.html?page=programs&program_key=${programId} ">${program.title}</a>
        <span class="mx-2">></span>
        <span class="fw-bold">${subCardName}</span>
    `;

    // Helper function for rendering multi-row flows
    const renderMultiRowFlow = (title, data, subTitle = '') => {
        let flowHtml = `<div class="flow-section">`;
        if (title) {
            flowHtml += `<h3 class="flow-title">${title}</h3>`;
        }
        if (subTitle) {
            flowHtml += `<h4 class="flow-subtitle">${subTitle}</h4>`;
        }
        // data.forEach(row => {
        //     flowHtml += '<div class="flow-grid">';
        //     row.forEach((step, index) => {
        //         flowHtml += `<div class="flow-step"><span class="step-chip step-${index + 1}">${step}</span>${index < row.length - 1 ? '<i class="fas fa-long-arrow-alt-right arrow-icon"></i>' : ''}</div>`;
        //     });
        //     flowHtml += '</div>';
        // });
        data.forEach(row => {
            flowHtml += '<div class="flow-grid">';
            row.forEach((step, index) => {
                // Handle both string format and object format
                const stepName = typeof step === 'string' ? step : step.name;
                const stepCs = typeof step === 'string' ? '' : step.cs;
                const csAttribute = stepCs ? ` data-cs="${stepCs}"` : '';
                
                flowHtml += `<div class="flow-step"><span class="step-chip step-${index + 1}"${csAttribute}>${stepName}</span>${index < row.length - 1 ? '<i class="fas fa-long-arrow-alt-right arrow-icon"></i>' : ''}</div>`;
            });
            flowHtml += '</div>';
        });
        flowHtml += '</div>';
        return flowHtml;
    };

    // Special case: Melange > Sports
    if (program.title === 'Melange' && subCardName === 'Sports') {
        const flowContainer = document.getElementById('flow-container');
        flowContainer.innerHTML = `
            <ul class="nav nav-pills mb-3" id="mainTabs" role="tablist">
              <li class="nav-item" role="presentation"><button class="nav-link active" id="tab-runners" data-bs-toggle="pill" type="button" role="tab">Runners Club</button></li>
            </ul>
            <div id="tabContent"></div>
        `;
        const tabContent = document.getElementById('tabContent');
        const renderFlow = () => {
            const runnersRows = [
                [{name: 'Record', cs: '20501010101'}, {name: 'Select Activity', cs: '20501010102'}, {name: 'Run/Steps/Walk', cs: '20501010103'}, {name: 'Countdown Starts', cs: '20501010104'}, {name: 'Stop', cs: '20501010105'}, {name: 'Resume/Finish', cs: '20501010106'}, {name: 'Post', cs: '20501010107'}],
                [{name: 'Leaderboard', cs: '20501010201'}, {name: 'Carelon Runners', cs: '20501010202'}, {name: 'Carelon Runners Leaderboard', cs: '20501010203'}, {name: 'Activities', cs: '20501010204'}, {name: 'Daily Details', cs: '20501010205'}, {name: 'View Profile', cs: '20501010206'}, {name: 'Follow', cs: '20501010207'}, {name: 'Report/Block', cs: '20501010208'}, {name: 'Requested to Follow', cs: '20501010209'}],
                [{name: 'Import Activities', cs: '20501010301'}, {name: 'Import Activities form', cs: '20501010302'}],
                [{name: 'Follow Friends', cs: '20501010401'}, {name: 'Profile', cs: '20501010402'}, {name: 'Report/Block', cs: '20501010403'}, {name: 'Following/Followers', cs: '20501010404'}, {name: 'Follow', cs: '20501010405'}],
            ];
            tabContent.innerHTML = renderMultiRowFlow('Runners Club', runnersRows);
        };
        renderFlow();
        document.getElementById('tab-runners').addEventListener('click', () => renderFlow());
        return;

    // Special case: Melange > Think Green
    } else if (program.title === 'Melange' && subCardName === 'Think Green') {
        const flowContainer = document.getElementById('flow-container');
        flowContainer.innerHTML = `
            <ul class="nav nav-pills mb-3" id="mainTabs" role="tablist">
              <li class="nav-item" role="presentation"><button class="nav-link active" id="tab-directory" data-bs-toggle="pill" type="button" role="tab">Directory</button></li>
              <li class="nav-item" role="presentation"><button class="nav-link" id="tab-upload-photos" data-bs-toggle="pill" type="button" role="tab">Upload Photos</button></li>
            </ul>
            <div id="tabContent"></div>
        `;
        const tabContent = document.getElementById('tabContent');
        const renderFlow = (which) => {
            const directoryData = [[{name: 'Directories ', cs: '20502010101'}]];
            const uploadPhotosData = [[{name: 'Choose Videos', cs: '20502020101'}, {name: 'Choose Photos', cs: '20502020102'}, {name: 'Post', cs: '20502020103'}]];
            if (which === 'upload-photos') tabContent.innerHTML = renderMultiRowFlow('Upload Photos', uploadPhotosData);
            else tabContent.innerHTML = renderMultiRowFlow('Directory', directoryData);
        };
        renderFlow('directory');
        document.getElementById('tab-directory').addEventListener('click', () => renderFlow('directory'));
        document.getElementById('tab-upload-photos').addEventListener('click', () => renderFlow('upload-photos'));
        return;

    // Special case: Melange > Culture & Fun
    } else if (program.title === 'Melange' && subCardName === 'Culture & Fun') {
        const flowContainer = document.getElementById('flow-container');
        flowContainer.innerHTML = `
            <ul class="nav nav-pills mb-3" id="mainTabs" role="tablist">
              <li class="nav-item" role="presentation"><button class="nav-link active" id="tab-directory" data-bs-toggle="pill" type="button" role="tab">Directory</button></li>
              <li class="nav-item" role="presentation"><button class="nav-link" id="tab-one-minute-games" data-bs-toggle="pill" type="button" role="tab">One Minute Games</button></li>
              <li class="nav-item" role="presentation"><button class="nav-link" id="tab-tambola-winners" data-bs-toggle="pill" type="button" role="tab">Tambola Winners</button></li>
              <li class="nav-item" role="presentation"><button class="nav-link" id="tab-volunteering" data-bs-toggle="pill" type="button" role="tab">Volunteering</button></li>
            </ul>
            <div id="tabContent"></div>
        `;
        const tabContent = document.getElementById('tabContent');
        const renderFlow = (which) => {
            const directoryData = [[{name: 'Directories ', cs: '20503010101'}]];
            const oneMinuteGamesRows = [[{name: 'Enroll', cs: '20503020101'}, {name: 'Change RSVP', cs: '20503020102'}, {name: 'Participating Form', cs: '20503020103'}, {name: 'Submit', cs: '20503020104'}],
                [{name: 'Instructions', cs: '20503020201'}, {name: 'Details & Rules', cs: '20503020202'}], 
                [{name: 'Scan to Play Game', cs: '20503020301'}, {name: 'Scan to play', cs: '20503020302'}, {name: 'Manual Entry', cs: '20503020303'}, {name: 'Submit', cs: '20503020304'}], 
                [{name: 'Collect my Goody', cs: '20503020401'}, {name: 'Scan to play', cs: '20503020402'}, {name: 'Manual Entry', cs: '20503020403'}, {name: 'Submit', cs: '20503020404'}], 
                [{name: 'Leaderboard', cs: '20503020501'}, {name: 'Game Winner Details', cs: '20503020502'}], 
                [{name: 'Photos & Videos', cs: '20503020601'}, {name: 'Upload Videos & Images', cs: '20503020602'}, {name: 'Post', cs: '20503020603'}, {name: 'views', cs: '20503020604'}, {name: 'Likes', cs: '20503020605'}], 
                [{name: 'Loop Wire Game', cs: '20503020701'}, {name: 'Scan to Play', cs: '20503020702'}, {name: 'Scan to play', cs: '20503020703'}, {name: 'Manual Entry', cs: '20503020704'}, {name: 'Submit', cs: '20503020705'}]];
            const tambolaWinnersRows = [[{name: 'Collect my Goody', cs: '20503030101'}, {name: 'Scan the QR Code', cs: '20503030102'}, {name: 'Manual Entry', cs: '20503030103'}, {name: 'Submit', cs: '20503030104'}], 
                [{name: 'Winner Report', cs: '20503030201'}, {name: 'Winners List', cs: '20503030202'}, {name: 'Export Report', cs: '20503030203'}, {name: 'Submit', cs: '20503030204'}], 
                [{name: 'Office Location', cs: '20503030301'}, {name: 'Location Upadating Form', cs: '20503030302'}, {name: 'Submit', cs: '20503030303'}]];
            const volunteeringRows = [[{name: 'RSVP', cs: '20503040101'}, {name: 'Joining Form', cs: '20503040102'}, {name: 'Submit', cs: '20503040103'}, {name: 'Change RSVP', cs: '20503040104'}], 
                [{name: 'Check-in', cs: '20503040201'}, {name: 'Manual Entry', cs: '20503040202'}, {name: 'Submit', cs: '20503040203'}], 
                [{name: 'Check-out', cs: '20503040301'}, {name: 'Manual Entry', cs: '20503040302'}, {name: 'Submit', cs: '20503040303'}]];
            if (which === 'one-minute-games') tabContent.innerHTML = renderMultiRowFlow('One Minute Games', oneMinuteGamesRows);
            else if (which === 'tambola-winners') tabContent.innerHTML = renderMultiRowFlow('Tambola Winners', tambolaWinnersRows);
            else if (which === 'volunteering') tabContent.innerHTML = renderMultiRowFlow('Volunteering', volunteeringRows);
            else tabContent.innerHTML = renderMultiRowFlow('Directory', directoryData);
        };
        renderFlow('directory');
        document.getElementById('tab-directory').addEventListener('click', () => renderFlow('directory'));
        document.getElementById('tab-one-minute-games').addEventListener('click', () => renderFlow('one-minute-games'));
        document.getElementById('tab-tambola-winners').addEventListener('click', () => renderFlow('tambola-winners'));
        document.getElementById('tab-volunteering').addEventListener('click', () => renderFlow('volunteering'));
        return;

    // Special case: Melange > Carelon Library
    } else if (program.title === 'Melange' && subCardName === 'Carelon Library') {
        const flowContainer = document.getElementById('flow-container');
        flowContainer.innerHTML = `
            <ul class="nav nav-pills mb-3" id="mainTabs" role="tablist">
              <li class="nav-item" role="presentation"><button class="nav-link active" id="tab-books-at-work" data-bs-toggle="pill" type="button" role="tab">Books at Work</button></li>
              <li class="nav-item" role="presentation"><button class="nav-link" id="tab-readers-club-meet" data-bs-toggle="pill" type="button" role="tab">Readers Club Meet</button></li>
              <li class="nav-item" role="presentation"><button class="nav-link" id="tab-directory" data-bs-toggle="pill" type="button" role="tab">Directory</button></li>
            </ul>
            <div id="tabContent"></div>
        `;
        const tabContent = document.getElementById('tabContent');
        const renderFlow = (which) => {
            const booksAtWorkRows = [
                [{name: 'Catalog', cs: '20504010101'}, {name: 'Library', cs: '20504010102'}, {name: 'View Reviews', cs: '20504010103'}, {name: 'Rating', cs: '20504010104'}, {name: 'Submit', cs: '20504010105'}],
                [{name: 'Check-in', cs: '20504010201'}, {name: 'Scan the QR Code', cs: '20504010202'}, {name: 'Manual Entry', cs: '20504010203'}, {name: 'Submit', cs: '20504010204'}],
                [{name: 'My Library Activities', cs: '20504010301'}, {name: 'Explore Books', cs: '20504010302'}],
                [{name: 'Borrow a book', cs: '20504010401'}, {name: 'Scan the QR Code', cs: '20504010402'}, {name: 'Manual Entry', cs: '20504010403'}, {name: 'Submit', cs: '20504010404'}],
                [{name: 'Return a book', cs: '20504010501'}, {name: 'Scan the QR Code', cs: '20504010502'}, {name: 'Manual Entry', cs: '20504010503'}, {name: 'Submit', cs: '20504010504'}],
                [{name: 'Klib', cs: '20504010601'}, {name: 'Redirecting to the browser', cs: '20504010602'}],
                [{name: 'Quick help', cs: '20504010701'}, {name: 'Request a Quick Help', cs: '20504010702'}, {name: 'Submit', cs: '20504010703'}]];
            const readersClubMeetRows = [
                [{name: 'RSVP', cs: '20504020101'}, {name: 'Participating form', cs: '20504020102'}, {name: 'Submit', cs: '20504020103'}],
                [{name: 'Check-in', cs: '20504020201'}, {name: 'Scan the QR Code', cs: '20504020202'}, {name: 'Manual Entry', cs: '20504020203'}, {name: 'Submit', cs: '20504020204'}],
                [{name: 'Feedback', cs: '20504020301'}, {name: 'Feedback Form', cs: '20504020302'}, {name: 'Submit', cs: '20504020303'}],
                [{name: 'Photos & Videos', cs: '20504020401'}, {name: 'Upload Videos & Images', cs: '20504020402'}, {name: 'Post', cs: '20504020403'}, {name: 'Views', cs: '20504020404'}, {name: 'Likes', cs: '20504020405'}]
            ];
            const directoryData = [[{name: 'Directories', cs: '20504030101'}, {name: 'Directory List', cs: '20504030102'}]];
            if (which === 'readers-club-meet') tabContent.innerHTML = renderMultiRowFlow('Readers Club Meet', readersClubMeetRows);
            else if (which === 'directory') tabContent.innerHTML = renderMultiRowFlow('Directory', directoryData);
            else tabContent.innerHTML = renderMultiRowFlow('Books at Work', booksAtWorkRows);
        };
        renderFlow('books-at-work');
        document.getElementById('tab-books-at-work').addEventListener('click', () => renderFlow('books-at-work'));
        document.getElementById('tab-readers-club-meet').addEventListener('click', () => renderFlow('readers-club-meet'));
        document.getElementById('tab-directory').addEventListener('click', () => renderFlow('directory'));
        return;

    // Special case: Melange > ArtiZen
    } else if (program.title === 'Melange' && subCardName === 'ArtiZen') {
        const flowContainer = document.getElementById('flow-container');
        flowContainer.innerHTML = `
            <ul class="nav nav-pills mb-3" id="mainTabs" role="tablist">
              <li class="nav-item" role="presentation"><button class="nav-link active" id="tab-directory" data-bs-toggle="pill" type="button" role="tab">Directory</button></li>
              <li class="nav-item" role="presentation"><button class="nav-link" id="tab-follow-friends" data-bs-toggle="pill" type="button" role="tab">Follow Friends</button></li>
            </ul>
            <div id="tabContent"></div>
        `;
        const tabContent = document.getElementById('tabContent');
        const renderFlow = (which) => {
            const directoryData = [[{name: 'Directories', cs: '20505010101'}, {name: 'Directory List', cs: '20505010102'}]];
            const followFriendsData = [[{name: 'Followers', cs: '20505020101'}, {name: 'Profile', cs: '20505020102'}, {name: 'Report/Block', cs: '20505020103'}, {name: 'Following/Followers', cs: '20505020104'}, {name: 'Follow', cs: '20505020105'}]];
            if (which === 'follow-friends') tabContent.innerHTML = renderMultiRowFlow('Follow Friends', followFriendsData);
            else tabContent.innerHTML = renderMultiRowFlow('Directory', directoryData);
        };
        renderFlow('directory');
        document.getElementById('tab-directory').addEventListener('click', () => renderFlow('directory'));
        document.getElementById('tab-follow-friends').addEventListener('click', () => renderFlow('follow-friends'));
        return;

    // Special case: Melange > Swara
    } else if (program.title === 'Melange' && subCardName === 'Swara') {
        const flowContainer = document.getElementById('flow-container');
        flowContainer.innerHTML = `
            <ul class="nav nav-pills mb-3" id="mainTabs" role="tablist">
              <li class="nav-item" role="presentation"><button class="nav-link active" id="tab-calendar" data-bs-toggle="pill" type="button" role="tab">Calendar</button></li>
            </ul>
            <div id="tabContent"></div>
        `;
        const tabContent = document.getElementById('tabContent');
        const renderFlow = () => {
            const calendarData = [[ {name: 'List of event dates', cs: '20506010101'}]];
            tabContent.innerHTML = renderMultiRowFlow('Calendar', calendarData);
        };
        renderFlow();
        document.getElementById('tab-calendar').addEventListener('click', () => renderFlow());
        return;
        
    // Special case: Melange > Toastmaster
    } else if (program.title === 'Melange' && subCardName === 'Toastmaster') {
        const flowContainer = document.getElementById('flow-container');
        flowContainer.innerHTML = `
            <ul class="nav nav-pills mb-3" id="mainTabs" role="tablist">
                <li class="nav-item" role="presentation"><button class="nav-link active" id="tab-next-meeting" data-bs-toggle="pill" type="button" role="tab">Next Meeting</button></li>
                <li class="nav-item" role="presentation"><button class="nav-link" id="tab-post-updates" data-bs-toggle="pill" type="button" role="tab">Post Updates</button></li>
            </ul>
            <div id="tabContent"></div>
        `;
        const tabContent = document.getElementById('tabContent');
        const renderFlow = (which) => {
            const nextMeetingData = [['Agenda & Roles', 'Table Topic']];
            const postUpdatesData = [
                ['Upload Videos & Images', 'Post', 'Views', 'Likes'],
                ['Follow Friends', 'Followers']
            ];

            if (which === 'post-updates') {
                tabContent.innerHTML = renderMultiRowFlow('Post Updates', postUpdatesData);
            } else {
                tabContent.innerHTML = renderMultiRowFlow('Next Meeting', nextMeetingData);
            }
        };
        renderFlow('next-meeting'); // Default view
        document.getElementById('tab-next-meeting').addEventListener('click', () => renderFlow('next-meeting'));
        document.getElementById('tab-post-updates').addEventListener('click', () => renderFlow('post-updates'));
        return;
    }


    // Default: Render Flows for all other cards
    const flowContainer = document.getElementById('flow-container');
    flowContainer.innerHTML = '';

    subCard.flows.forEach(flow => {
        const flowSection = document.createElement('div');
        flowSection.className = 'flow-section';
        let flowHtml = `<h3 class="flow-title">${flow.title}</h3><div class="flow-grid">`;
        flow.steps.forEach((step, index) => {
            // Handle both string format and object format
            const stepName = typeof step === 'string' ? step : step.name;
            const stepCs = typeof step === 'string' ? '' : step.cs;
            const csAttribute = stepCs ? ` data-cs="${stepCs}"` : '';
            
            flowHtml += `<div class="flow-step"><span class="step-chip step-${index + 1}"${csAttribute}>${stepName}</span>${index < flow.steps.length - 1 ? '<i class="fas fa-long-arrow-alt-right arrow-icon"></i>' : ''}</div>`;
        });
        flowHtml += '</div>';
        flowSection.innerHTML = flowHtml;
        flowContainer.appendChild(flowSection);
    });
}