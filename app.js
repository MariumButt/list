$(document).ready(function(){
    $("#add-Btn").click(function(){
        let task = $("#taskInput").val();
        if (task !== ""){
            $('#taskList').append(`
            <li>
            <span class= "task-text">${task}</span>
            <div>
            <button class="complete">✔</button>
            <button class="delete">✖</button>
            </div>
            </li>`);
            $("#taskInput").val("");
        }
    });
    $("#taskList").on("click",".delete",function(){
        $(this).closest("li").remove();
    });
    $("#taskList").on("click", ".complete", function(){
        $(this).closet("li").find(".task-text").toggleClass("completed");
    });
});

