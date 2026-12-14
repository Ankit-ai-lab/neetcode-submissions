/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
        let curr = head
        let last  = null
       let next;

        while(curr!==null){
            next  = curr.next
            curr.next = last
           last  = curr
           curr= next

        }return last
    }
}
