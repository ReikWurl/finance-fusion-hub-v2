/* =========================================================
   FINANCE FUSION HUB
   CONSULTATION MANAGEMENT
   ========================================================= */


/* Supabase client is created and authorised by auth.js. */
let supabaseClient = null;

/* =========================================================
   GLOBAL DATA
   ========================================================= */

let consultations = [];


/* =========================================================
   DOM READY
   ========================================================= */

document.addEventListener("DOMContentLoaded", async function () {
    const admin = await requireAdmin();
    if (!admin) return;
    supabaseClient = window.supabaseClient;
    initializeRefreshButton();
    initializeSearch();
    initializeModal();
    const logout = document.getElementById("logoutBtn");
    if (logout) logout.addEventListener("click", signOutAdmin);
    await loadConsultations();
});


/* =========================================================
   LOAD CONSULTATIONS
   ========================================================= */

async function loadConsultations() {

    const tableBody =
        document.getElementById(
            "consultationsTableBody"
        );


    if (!tableBody) {
        return;
    }


    tableBody.innerHTML = `
        <tr>
            <td colspan="7" class="loading-cell">
                <i class="fas fa-spinner fa-spin"></i>
                Loading consultation requests...
            </td>
        </tr>
    `;


    if (!supabaseClient) {

        showPageError(
            "Supabase is not initialized."
        );

        return;
    }


    try {

        const {
            data,
            error
        } = await supabaseClient

            .from("consultations")

            .select("*")

            .order(
                "created_at",
                {
                    ascending: false
                }
            );


        if (error) {

            console.error(
                "Supabase query error:",
                error
            );


            tableBody.innerHTML = `
                <tr>
                    <td colspan="7" class="error-cell">
                        <i class="fas fa-circle-exclamation"></i>
                        ${escapeHTML(error.message)}
                    </td>
                </tr>
            `;

            return;
        }


        consultations =
            Array.isArray(data)
                ? data
                : [];


        console.log(
            "Consultations loaded:",
            consultations
        );


        updateStatistics();

        renderConsultations(
            consultations
        );

    } catch (error) {

        console.error(
            "Unexpected error:",
            error
        );


        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="error-cell">
                    <i class="fas fa-circle-exclamation"></i>
                    Unable to load consultation requests.
                </td>
            </tr>
        `;
    }
}


/* =========================================================
   RENDER CONSULTATIONS
   ========================================================= */

function renderConsultations(
    data
) {

    const tableBody =
        document.getElementById(
            "consultationsTableBody"
        );


    if (!tableBody) {
        return;
    }


    if (!data.length) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="7" class="empty-cell">

                    <i class="fas fa-inbox"></i>

                    No consultation requests found.

                </td>
            </tr>
        `;

        return;
    }


    tableBody.innerHTML =
        data.map(function (item) {

            const fullName =
                item.full_name || "—";

            const email =
                item.email || "—";

            const phone =
                item.phone || "—";

            const service =
                item.service || "—";

            const preferredDate =
                formatDate(
                    item.preferred_date
                );

            const preferredTime =
                item.preferred_time || "—";

            const message =
                item.message || "";


            return `

                <tr>

                    <!-- CLIENT -->

                    <td>

                        <div class="client-name">

                            <strong>
                                ${escapeHTML(fullName)}
                            </strong>

                        </div>

                    </td>


                    <!-- CONTACT -->

                    <td>

                        <div class="contact-info">

                            <a href="mailto:${escapeAttribute(email)}">

                                <i class="fas fa-envelope"></i>

                                ${escapeHTML(email)}

                            </a>


                            <a href="tel:${escapeAttribute(phone)}">

                                <i class="fas fa-phone"></i>

                                ${escapeHTML(phone)}

                            </a>

                        </div>

                    </td>


                    <!-- SERVICE -->

                    <td>

                        <span class="service-badge">

                            ${escapeHTML(service)}

                        </span>

                    </td>


                    <!-- DATE -->

                    <td>

                        ${escapeHTML(preferredDate)}

                    </td>


                    <!-- TIME -->

                    <td>

                        ${escapeHTML(preferredTime)}

                    </td>


                    <!-- STATUS -->

                    <td>
                        <select class="status-select" data-id="${escapeAttribute(item.id || "")}" aria-label="Update status">
                            ${["new","contacted","confirmed","completed","cancelled"].map(status => `<option value="${status}" ${String(item.status || "new").toLowerCase() === status ? "selected" : ""}>${status.charAt(0).toUpperCase()+status.slice(1)}</option>`).join("")}
                        </select>
                    </td>

                    <!-- MESSAGE -->

                    <td>

                        ${
                            message
                            ?
                            `
                            <button
                                type="button"
                                class="message-btn"
                                data-message="${escapeAttribute(message)}"
                                data-client="${escapeAttribute(fullName)}">

                                <i class="fas fa-comment"></i>

                                View

                            </button>
                            `
                            :
                            `<span>—</span>`
                        }

                    </td>

                </tr>

            `;

        }).join("");


    initializeMessageButtons();
    initializeStatusControls();
}



function initializeStatusControls(){
    document.querySelectorAll(".status-select").forEach(select=>{
        select.addEventListener("change", async ()=>{
            const id=select.dataset.id; if(!id || !supabaseClient)return;
            select.disabled=true;
            const {error}=await supabaseClient.from("consultations").update({status:select.value,updated_at:new Date().toISOString()}).eq("id",id);
            select.disabled=false;
            if(error){console.error(error); alert("Could not update the consultation status. Check your database RLS policy."); return;}
            const item=consultations.find(x=>String(x.id)===String(id)); if(item){item.status=select.value;}
        });
    });
}

/* =========================================================
   STATISTICS
   ========================================================= */

function updateStatistics() {

    const totalElement =
        document.getElementById(
            "totalConsultations"
        );


    const todayElement =
        document.getElementById(
            "todayConsultations"
        );


    const serviceElement =
        document.getElementById(
            "serviceCount"
        );


    if (totalElement) {

        totalElement.textContent =
            consultations.length;

    }


    const today = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Africa/Nairobi",
        year: "numeric", month: "2-digit", day: "2-digit"
    }).format(new Date());


    const todayCount =
        consultations.filter(
            function (item) {

                if (!item.created_at) {
                    return false;
                }


                return (
                    item.created_at
                        .split("T")[0]
                    === today
                );

            }
        ).length;


    if (todayElement) {

        todayElement.textContent =
            todayCount;

    }


    const services =
        new Set(
            consultations
                .map(
                    function (item) {
                        return item.service;
                    }
                )
                .filter(Boolean)
        );


    if (serviceElement) {

        serviceElement.textContent =
            services.size;

    }
}


/* =========================================================
   REFRESH BUTTON
   ========================================================= */

function initializeRefreshButton() {

    const button =
        document.getElementById(
            "refreshBtn"
        );


    if (!button) {
        return;
    }


    button.addEventListener(
        "click",
        async function () {

            const originalHTML =
                button.innerHTML;


            button.disabled = true;


            button.innerHTML = `
                <i class="fas fa-spinner fa-spin"></i>
                Refreshing...
            `;


            await loadConsultations();


            button.disabled = false;

            button.innerHTML =
                originalHTML;

        }
    );
}


/* =========================================================
   SEARCH
   ========================================================= */

function initializeSearch() {

    const input =
        document.getElementById(
            "searchInput"
        );


    if (!input) {
        return;
    }


    input.addEventListener(
        "input",
        function () {

            const search =
                input.value
                    .trim()
                    .toLowerCase();


            if (!search) {

                renderConsultations(
                    consultations
                );

                return;
            }


            const filtered =
                consultations.filter(
                    function (item) {

                        return [

                            item.full_name,

                            item.email,

                            item.phone,

                            item.service,

                            item.message,

                            item.preferred_date,

                            item.preferred_time

                        ]
                        .filter(Boolean)
                        .join(" ")
                        .toLowerCase()
                        .includes(search);

                    }
                );


            renderConsultations(
                filtered
            );

        }
    );
}


/* =========================================================
   MESSAGE BUTTONS
   ========================================================= */

function initializeMessageButtons() {

    const buttons =
        document.querySelectorAll(
            ".message-btn"
        );


    buttons.forEach(
        function (button) {

            button.addEventListener(
                "click",
                function () {

                    const message =
                        button.dataset.message
                        || "No message provided.";


                    const client =
                        button.dataset.client
                        || "Client";


                    openMessageModal(
                        client,
                        message
                    );

                }
            );

        }
    );
}


/* =========================================================
   MODAL
   ========================================================= */

function initializeModal() {

    const modal =
        document.getElementById(
            "messageModal"
        );


    const closeButton =
        document.getElementById(
            "closeMessageModal"
        );


    if (!modal) {
        return;
    }


    if (closeButton) {

        closeButton.addEventListener(
            "click",
            function () {

                closeMessageModal();

            }
        );

    }


    modal.addEventListener(
        "click",
        function (event) {

            if (
                event.target === modal
            ) {

                closeMessageModal();

            }

        }
    );


    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape"
            ) {

                closeMessageModal();

            }

        }
    );
}


/* =========================================================
   OPEN MODAL
   ========================================================= */

function openMessageModal(
    client,
    message
) {

    const modal =
        document.getElementById(
            "messageModal"
        );


    const clientName =
        document.getElementById(
            "modalClientName"
        );


    const messageBox =
        document.getElementById(
            "modalMessage"
        );


    if (!modal) {
        return;
    }


    if (clientName) {

        clientName.textContent =
            client;

    }


    if (messageBox) {

        messageBox.textContent =
            message;

    }


    modal.hidden = false;
    modal.classList.add("active");

    document.body.classList.add(
        "modal-open"
    );
}


/* =========================================================
   CLOSE MODAL
   ========================================================= */

function closeMessageModal() {

    const modal =
        document.getElementById(
            "messageModal"
        );


    if (!modal) {
        return;
    }


    modal.hidden = true;
    modal.classList.remove("active");

    document.body.classList.remove(
        "modal-open"
    );
}


/* =========================================================
   PAGE ERROR
   ========================================================= */

function showPageError(
    message
) {

    const tableBody =
        document.getElementById(
            "consultationsTableBody"
        );


    if (!tableBody) {
        return;
    }


    tableBody.innerHTML = `
        <tr>
            <td colspan="7" class="error-cell">

                <i class="fas fa-circle-exclamation"></i>

                ${escapeHTML(message)}

            </td>
        </tr>
    `;
}


/* =========================================================
   FORMAT DATE
   ========================================================= */

function formatDate(
    date
) {

    if (!date) {
        return "—";
    }


    const parsed =
        new Date(date);


    if (Number.isNaN(
        parsed.getTime()
    )) {

        return date;

    }


    return parsed.toLocaleDateString(
        "en-GB",
        {
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }
    );
}


/* =========================================================
   ESCAPE HTML
   ========================================================= */

function escapeHTML(
    value
) {

    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}


/* =========================================================
   ESCAPE ATTRIBUTE
   ========================================================= */

function escapeAttribute(
    value
) {

    return escapeHTML(value);
}